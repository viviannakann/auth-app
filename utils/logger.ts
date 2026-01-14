/**
 * Production-Safe Logger
 *
 * Logs are disabled in production builds to:
 * 1. Prevent sensitive data exposure
 * 2. Improve performance
 * 3. Reduce bundle size
 *
 * Usage:
 *   import { logger } from '../utils/logger';
 *   logger.log('User logged in:', email);  // Only shows in dev
 *   logger.error('Login failed:', error);  // Shows in dev + production error tracking
 */

const isDevelopment = __DEV__;

/**
 * Log levels for different scenarios
 */
type LogLevel = 'log' | 'info' | 'warn' | 'error' | 'debug';

/**
 * Logger utility with production safety
 */
export const logger = {
  /**
   * General logging - disabled in production
   */
  log: (...args: any[]) => {
    if (isDevelopment) {
      console.log(...args);
    }
  },

  /**
   * Info logging - disabled in production
   */
  info: (...args: any[]) => {
    if (isDevelopment) {
      console.info(...args);
    }
  },

  /**
   * Warning logging - enabled in production
   */
  warn: (...args: any[]) => {
    console.warn(...args);
    // TODO: Send to error tracking service (Sentry, Bugsnag) in production
  },

  /**
   * Error logging - always enabled
   */
  error: (...args: any[]) => {
    console.error(...args);
    // TODO: Send to error tracking service (Sentry, Bugsnag) in production
  },

  /**
   * Debug logging - disabled in production
   */
  debug: (...args: any[]) => {
    if (isDevelopment) {
      console.debug(...args);
    }
  },
};

/**
 * Sensitive data logger - NEVER logs sensitive info in production
 * Use this for logging user data, tokens, passwords, etc.
 */
export const loggerSensitive = {
  log: (...args: any[]) => {
    if (isDevelopment) {
      console.log('[SENSITIVE]', ...args);
    }
  },

  error: (message: string) => {
    if (isDevelopment) {
      console.error('[SENSITIVE]', message);
    } else {
      // In production, log generic message without details
      console.error('A sensitive operation failed');
    }
  },
};

/**
 * Create namespaced logger for specific modules
 * Example: const authLogger = createLogger('AUTH');
 */
export const createLogger = (namespace: string) => ({
  log: (...args: any[]) => logger.log(`[${namespace}]`, ...args),
  info: (...args: any[]) => logger.info(`[${namespace}]`, ...args),
  warn: (...args: any[]) => logger.warn(`[${namespace}]`, ...args),
  error: (...args: any[]) => logger.error(`[${namespace}]`, ...args),
  debug: (...args: any[]) => logger.debug(`[${namespace}]`, ...args),
});
