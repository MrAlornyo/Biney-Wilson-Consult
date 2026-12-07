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
      let payload: BootstrapPayload | null = null;

      try {
        const res = await fetch('/api/bootstrap', { headers: { Accept: 'application/json' } });
        const contentType = res.headers.get('content-type') || '';
        if (res.ok && contentType.includes('application/json')) {
          payload = (await res.json()) as BootstrapPayload;
        }
      } catch {
        // Ignore API connectivity error and fall back to static bootstrap snapshot
      }

      if (!payload) {
        const staticRes = await fetch('/data/bootstrap.json', {
          headers: { Accept: 'application/json' },
        });
        if (!staticRes.ok) {
          throw new Error(`Unable to load site content (${staticRes.status}).`);
        }
        payload = (await staticRes.json()) as BootstrapPayload;
      }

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
