"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { PortfolioStatusPayload } from "@/app/api/status/route";

interface StatusContextValue {
  data: PortfolioStatusPayload | null;
  loading: boolean;
  refreshing: boolean;
  probeCount: number;
  refresh: () => Promise<void>;
}

const StatusContext = createContext<StatusContextValue | null>(null);

export function StatusProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<PortfolioStatusPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [probeCount, setProbeCount] = useState(0);

  const load = useCallback(async (fresh = false) => {
    if (fresh) setRefreshing(true);
    try {
      const res = await fetch(fresh ? "/api/status?fresh=1" : "/api/status", {
        cache: "no-store",
      });
      if (res.ok) {
        const payload = (await res.json()) as PortfolioStatusPayload;
        setData(payload);
        setProbeCount((c) => c + 1);
      }
    } catch {
      // Keep previous reading if offline
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void load(false);
  }, [load]);

  const refresh = useCallback(async () => {
    await load(true);
  }, [load]);

  return (
    <StatusContext.Provider value={{ data, loading, refreshing, probeCount, refresh }}>
      {children}
    </StatusContext.Provider>
  );
}

export function useSystemStatus() {
  const ctx = useContext(StatusContext);
  if (!ctx) throw new Error("useSystemStatus must be used inside StatusProvider");
  return ctx;
}
