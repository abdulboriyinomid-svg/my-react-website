const CACHE_PREFIX = 'myuz_api_cache_v1_';

export function readClientCache(key) {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + key);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function writeClientCache(key, data, ttlMs) {
  try {
    const now = Date.now();
    const entry = {
      data,
      savedAt: now,
      expiresAt: now + ttlMs,
    };
    localStorage.setItem(CACHE_PREFIX + key, JSON.stringify(entry));
    return entry;
  } catch {
    return null;
  }
}

export async function fetchLiveJson(url, cacheKey, ttlMs, { forceRefresh = false } = {}) {
  const existing = readClientCache(cacheKey);
  if (!forceRefresh && existing && Date.now() < existing.expiresAt) {
    return {
      data: existing.data,
      savedAt: existing.savedAt,
      fromClientCache: true,
      isStale: false,
    };
  }

  const sep = url.includes('?') ? '&' : '?';
  const requestUrl = forceRefresh ? `${url}${sep}refresh=true` : url;

  const response = await fetch(requestUrl);
  const body = await response.json().catch(() => ({}));

  if (!response.ok) {
    const msg = body?.error || `Server xatosi (HTTP ${response.status})`;
    if (existing?.data) {
      return {
        data: existing.data,
        savedAt: existing.savedAt,
        fromClientCache: true,
        isStale: true,
        warning: `${msg}. Keshdagi oxirgi ma’lumot ko‘rsatilmoqda.`,
      };
    }
    throw new Error(msg);
  }

  writeClientCache(cacheKey, body, ttlMs);
  return {
    data: body,
    savedAt: Date.now(),
    fromClientCache: false,
    isStale: Boolean(body?.isStale),
    warning: body?.warning || null,
  };
}
