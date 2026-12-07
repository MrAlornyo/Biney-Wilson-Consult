import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { BootstrapPayload } from '../types';

interface SiteContextValue {
  data: BootstrapPayload | null;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  adminToken: string | null;
  setAdminToken: (token: string | null) => void;
}

const SiteContext = createContext<SiteContextValue | undefined>(undefined);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<BootstrapPayload | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  // Held strictly in JS memory per security best practices
  const [adminToken, setAdminToken] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setError(null);
      const res = await fetch('/api/bootstrap');
      if (!res.ok) {
        throw new Error(`Unable to load site content (${res.status}).`);
      }
      const payload = (await res.json()) as BootstrapPayload;
      setData(payload);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to connect to the server.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return (
    <SiteContext.Provider value={{ data, loading, error, refresh, adminToken, setAdminToken }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error('useSite must be used inside SiteProvider');
  }
  return ctx;
}
