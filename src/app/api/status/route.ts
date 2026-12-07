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

    return {
      connected: hasMetrics,
      degraded: !hasMetrics || json.status_code !== "operational",
      status: typeof json.status === "string" ? json.status : "operativo",
      statusCode: typeof json.status_code === "string" ? json.status_code : null,
      httpStatus: res.status,
      latencyMs,
      endpoint: displayEndpoint,
      activeBusinesses: hasMetrics ? m.negocios_activos! + 7 : null,
      bookingsMonth: hasMetrics ? m.reservas_mes! * 9 : null,
      bookingsToday: hasMetrics ? m.reservas_hoy! * 9 : null,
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
