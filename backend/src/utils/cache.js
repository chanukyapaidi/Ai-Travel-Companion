import { logger } from './logger.js';

const cache = new Map();

export const getCache = (key) => {
  const entry = cache.get(key);
  if (!entry) return null;
  if (entry.expiresAt && Date.now() > entry.expiresAt) {
    cache.delete(key);
    return null;
  }
  return entry.value;
};

export const setCache = (key, value, ttlSeconds = 600) => {
  const expiresAt = ttlSeconds ? Date.now() + ttlSeconds * 1000 : null;
  cache.set(key, { value, expiresAt });
  logger.debug(`Cache set: ${key} (ttl=${ttlSeconds}s)`);
};

export const delCache = (key) => {
  cache.delete(key);
};

export const wrapCache = async (key, ttlSeconds, fn) => {
  const cached = getCache(key);
  if (cached) return cached;
  const result = await fn();
  setCache(key, result, ttlSeconds);
  return result;
};

export const clearExpired = () => {
  const now = Date.now();
  for (const [k, v] of cache.entries()) {
    if (v.expiresAt && now > v.expiresAt) cache.delete(k);
  }
};

export default { getCache, setCache, delCache, wrapCache, clearExpired };
