"use client";
import { useEffect, useState } from "react";
import { api } from "./api";

/**
 * Whether paid contact unlock is switched on platform-wide.
 *
 * Read from the public `/api/config` endpoint (`unlockPaymentsEnabled`). It
 * defaults to `false` (unlock is free) while loading and when the request
 * fails, so the payment UI can never appear by accident. The result is cached
 * in-module so repeated mounts don't re-fetch within a session.
 */
let cached: boolean | null = null;

export function useUnlockPayments(): { enabled: boolean; loading: boolean } {
  const [enabled, setEnabled] = useState<boolean>(cached ?? false);
  const [loading, setLoading] = useState<boolean>(cached === null);

  useEffect(() => {
    if (cached !== null) return; // state was initialised from the cache
    let active = true;
    api.getPublicConfig()
      .then((cfg) => {
        cached = cfg.unlockPaymentsEnabled === true;
        if (active) setEnabled(cached);
      })
      .catch(() => { if (active) setEnabled(false); }) // fail closed: free unlock
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  return { enabled, loading };
}
