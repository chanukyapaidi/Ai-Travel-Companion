import { logger } from './logger.js';

export const withRetries = async (fn, options = {}) => {
  const maxRetries = options.maxRetries ?? 3;
  const baseDelay = options.baseDelay ?? 250; // ms

  let attempt = 0;
  while (true) {
    try {
      attempt += 1;
      if (attempt > 1) logger.info(`Retry attempt ${attempt}...`);
      return await fn();
    } catch (err) {
      if (attempt >= maxRetries) {
        logger.error(`Operation failed after ${attempt} attempts.`);
        throw err;
      }

      const backoff = baseDelay * Math.pow(2, attempt - 1);
      const jitter = Math.floor(Math.random() * 100);
      const delay = backoff + jitter;

      logger.warn(`Attempt ${attempt} failed. Retrying in ${delay}ms. Error: ${err?.message || err}`);
      await new Promise((res) => setTimeout(res, delay));
    }
  }
};

export default { withRetries };
