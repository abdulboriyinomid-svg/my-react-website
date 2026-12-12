import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchLiveJson, readClientCache } from '../utils/apiClient';

export function useLiveData(url, cacheKey, ttlMs, { autoRefreshMs = ttlMs, enabled = true } = {}) {
  const initialCache = readClientCache(cacheKey);
  const [data, setData] = useState(() => initialCache?.data || null);
  const [loading, setLoading] = useState(() => enabled && !initialCache?.data);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [warning, setWarning] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(() =>
    initialCache?.savedAt ? new Date(initialCache.savedAt) : null
  );
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const load = useCallback(
    async (forceRefresh = false) => {
      if (!enabled) return;
      const hasExisting = Boolean(readClientCache(cacheKey)?.data);
      if (forceRefresh || hasExisting) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);

      try {
        const res = await fetchLiveJson(url, cacheKey, ttlMs, { forceRefresh });
        if (!mountedRef.current) return;
        setData(res.data);
        setWarning(res.warning || null);
        setLastUpdated(new Date(res.savedAt || Date.now()));
      } catch (err) {
        if (!mountedRef.current) return;
        setError(err.message || 'Ma’lumotlarni yuklashda xatolik yuz berdi');
      } finally {
        if (mountedRef.current) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    },
    [url, cacheKey, ttlMs, enabled]
  );

  useEffect(() => {
    load(false);
  }, [load]);

  useEffect(() => {
    if (!enabled || !autoRefreshMs) return undefined;
    // Cap individual setInterval delay below 2^31-1 ms (for 24h it's 86.4M ms, safe)
    const timer = setInterval(() => {
      load(true);
    }, autoRefreshMs);
    return () => clearInterval(timer);
  }, [load, autoRefreshMs, enabled]);

  return {
    data,
    loading,
    refreshing,
    error,
    warning,
    lastUpdated,
    refresh: () => load(true),
  };
}
