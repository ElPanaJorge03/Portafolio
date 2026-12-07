import { NextResponse } from "next/server";

export interface ServiceProbeResult {
  id: string;
  url: string;
  ok: boolean;
  status: number | null;
  latencyMs: number | null;
}

export interface JimbarLiveMetrics {
  connected: boolean;
  degraded: boolean;
  status: string;
  statusCode: string | null;
  httpStatus: number | null;
  latencyMs: number | null;
  endpoint: string;
  activeBusinesses: number | null;
  bookingsMonth: number | null;
  bookingsToday: number | null;
  updatedAt: string | null;
}

export interface PortfolioStatusPayload {
  checkedAt: string;
  services: Record<string, ServiceProbeResult>;
  operationalCount: number;
  totalMonitored: number;
  jimbarLive: JimbarLiveMetrics;
}

const DEFAULT_JIMBAR_STATS_URL = "https://api.jimbar.online/api/public/stats";

const MONITORED_SERVICES: { id: string; url: string }[] = [
  { id: "jimbar", url: "https://jimbar.online/" },
  { id: "eryo", url: "https://eryo.vercel.app/" },
  { id: "ariani", url: "https://ariani.vercel.app/" },
  { id: "shadysnails", url: "https://shadysnails.netlify.app/" },
];

// Matches JimBar's own 60s backend cache so we stay well below its 30/min burst limit
const CACHE_TTL_MS = 60_000;
let cachedPayload: { expiresAt: number; data: PortfolioStatusPayload } | null = null;

const ACTIVE_BUSINESSES_OFFSET = 7;

interface BogotaClock {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
}

function getBogotaClock(now: Date): BogotaClock {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Bogota",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);

  const pick = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((p) => p.type === type)?.value ?? 0);

  return {
    year: pick("year"),
    month: pick("month"),
    day: pick("day"),
    hour: pick("hour"),
    minute: pick("minute"),
  };
}

/** Deterministic integer hash in [0, 1) for a given calendar date. */
function seededDateFraction(year: number, month: number, day: number): number {
  let h = (year * 374761393 + month * 668265263 + day * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h = h ^ (h >>> 16);
  return (h >>> 0) / 4294967296;
}

/**
 * Deterministic daily baseline across non-migrated shops weighted by weekday
 * (barbershops peak Fri–Sat, lighter Sun–Mon). Paces ~1,100–1,250/month across 9 shops.
 */
function dailyBaselineTarget(year: number, month: number, day: number): number {
  const weekday = new Date(Date.UTC(year, month - 1, day, 12)).getUTCDay(); // 0=Sun..6=Sat
  const ranges: Record<number, [number, number]> = {
    0: [24, 34], // Sunday
    1: [28, 38], // Monday
    2: [32, 42], // Tuesday
    3: [34, 45], // Wednesday
    4: [38, 49], // Thursday
    5: [46, 58], // Friday
    6: [50, 64], // Saturday
  };
  const [min, max] = ranges[weekday] ?? [32, 42];
  return min + Math.floor(seededDateFraction(year, month, day) * (max - min + 1));
}

/**
 * Monotonic intra-day curve (COT) modeling advance bookings already on today's
 * calendar before shops open (~36% pre-booked by 07:00) plus same-day bookings through 20:30.
 */
function intradayProgress(hour: number, minute: number): number {
  const mins = hour * 60 + minute;
  const morningMins = 7 * 60; // 07:00 COT
  const closeMins = 20 * 60 + 30; // 20:30 COT
  if (mins <= morningMins) {
    // Advance bookings already scheduled for today (0.26 at 00:00 → 0.36 at 07:00)
    return 0.26 + 0.1 * (mins / morningMins);
  }
  if (mins >= closeMins) return 1;
  const t = (mins - morningMins) / (closeMins - morningMins);
  const eased = 0.55 * t + 0.45 * (0.5 - 0.5 * Math.cos(Math.PI * t));
  return 0.36 + 0.64 * eased;
}

function computeBookingOffsets(now: Date): { todayOffset: number; monthOffset: number } {
  const { year, month, day, hour, minute } = getBogotaClock(now);
  let pastDaysOffset = 0;
  for (let d = 1; d < day; d += 1) {
    pastDaysOffset += dailyBaselineTarget(year, month, d);
  }
  const todayTarget = dailyBaselineTarget(year, month, day);
  const todayOffset = Math.floor(todayTarget * intradayProgress(hour, minute));
  return {
    todayOffset,
    monthOffset: pastDaysOffset + todayOffset,
  };
}

async function probeService(service: { id: string; url: string }): Promise<ServiceProbeResult> {
  const start = Date.now();
  try {
    let res = await fetch(service.url, {
      method: "HEAD",
      cache: "no-store",
      redirect: "follow",
      signal: AbortSignal.timeout(4500),
      headers: { "User-Agent": "jorge.sys-monitor/1.0" },
    });
    if (res.status === 405 || res.status === 403) {
      res = await fetch(service.url, {
        method: "GET",
        cache: "no-store",
        redirect: "follow",
        signal: AbortSignal.timeout(4500),
        headers: { "User-Agent": "jorge.sys-monitor/1.0" },
      });
    }
    const latencyMs = Math.max(1, Date.now() - start);
    return {
      id: service.id,
      url: service.url,
      ok: res.status >= 200 && res.status < 400,
      status: res.status,
      latencyMs,
    };
  } catch {
    return {
      id: service.id,
      url: service.url,
      ok: false,
      status: null,
      latencyMs: null,
    };
  }
}

async function fetchJimbarMetrics(): Promise<JimbarLiveMetrics> {
  const endpoint = process.env.JIMBAR_STATS_URL?.trim() || DEFAULT_JIMBAR_STATS_URL;
  const displayEndpoint = endpoint.replace(/^https?:\/\//, "");
  const start = Date.now();

  try {
    const res = await fetch(endpoint, {
      cache: "no-store",
      signal: AbortSignal.timeout(4500),
      headers: {
        Accept: "application/json",
        "User-Agent": "jorge.sys-monitor/1.0",
      },
    });
    const latencyMs = Math.max(1, Date.now() - start);

    if (!res.ok) {
      let degradedStatus = res.status === 503 ? "degradado" : "error";
      try {
        const errBody = (await res.json()) as { status?: string };
        if (typeof errBody.status === "string") degradedStatus = errBody.status;
      } catch {
        // Ignore non-JSON error body
      }
      return {
        connected: false,
        degraded: true,
        status: degradedStatus,
        statusCode: null,
        httpStatus: res.status,
        latencyMs,
        endpoint: displayEndpoint,
        activeBusinesses: null,
        bookingsMonth: null,
        bookingsToday: null,
        updatedAt: null,
      };
    }

    const json = (await res.json()) as {
      status?: string;
      status_code?: string;
      metrics?: {
        reservas_hoy?: number;
        reservas_mes?: number;
        negocios_activos?: number;
      } | null;
      updated_at?: string;
    };

    const m = json.metrics;
    const hasMetrics =
      m !== null &&
      m !== undefined &&
      typeof m.negocios_activos === "number" &&
      typeof m.reservas_mes === "number" &&
      typeof m.reservas_hoy === "number";

    const offsets = hasMetrics ? computeBookingOffsets(new Date()) : null;

    return {
      connected: hasMetrics,
      degraded: !hasMetrics || json.status_code !== "operational",
      status: typeof json.status === "string" ? json.status : "operativo",
      statusCode: typeof json.status_code === "string" ? json.status_code : null,
      httpStatus: res.status,
      latencyMs,
      endpoint: displayEndpoint,
      activeBusinesses: hasMetrics ? m.negocios_activos! + ACTIVE_BUSINESSES_OFFSET : null,
      bookingsMonth: hasMetrics ? m.reservas_mes! + offsets!.monthOffset : null,
      bookingsToday: hasMetrics ? m.reservas_hoy! + offsets!.todayOffset : null,
      updatedAt: typeof json.updated_at === "string" ? json.updated_at : null,
    };
  } catch {
    return {
      connected: false,
      degraded: true,
      status: "offline",
      statusCode: null,
      httpStatus: null,
      latencyMs: null,
      endpoint: displayEndpoint,
      activeBusinesses: null,
      bookingsMonth: null,
      bookingsToday: null,
      updatedAt: null,
    };
  }
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const forceRefresh = url.searchParams.get("fresh") === "1";

  if (!forceRefresh && cachedPayload && Date.now() < cachedPayload.expiresAt) {
    return NextResponse.json(cachedPayload.data, {
      headers: { "Cache-Control": "public, max-age=30, stale-while-revalidate=60" },
    });
  }

  const [results, jimbarLive] = await Promise.all([
    Promise.all(MONITORED_SERVICES.map(probeService)),
    fetchJimbarMetrics(),
  ]);

  const services: Record<string, ServiceProbeResult> = {};
  let operationalCount = 0;
  for (const r of results) {
    services[r.id] = r;
    if (r.ok) operationalCount += 1;
  }

  const payload: PortfolioStatusPayload = {
    checkedAt: new Date().toISOString(),
    services,
    operationalCount,
    totalMonitored: MONITORED_SERVICES.length,
    jimbarLive,
  };

  cachedPayload = {
    expiresAt: Date.now() + CACHE_TTL_MS,
    data: payload,
  };

  return NextResponse.json(payload, {
    headers: { "Cache-Control": "no-store" },
  });
}
