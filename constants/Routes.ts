/**
 * Type-safe Route Constants
 * Production standard: Centralized route definitions with TypeScript
 */

import { Href } from 'expo-router';

/**
 * All application routes
 * Type-safe and autocomplete-friendly
 */
export const Routes = {
  HOME: '/home' as Href,
  LOGIN: '/login' as Href,
  SIGNUP: '/signup' as Href,
  DEBUG_STORAGE: '/debug-storage' as Href,
  INDEX: '/' as Href,
} as const;

/**
 * Type for all valid routes
 * Useful for function parameters that accept routes
 */
export type AppRoute = typeof Routes[keyof typeof Routes];

/**
 * Navigation helper with type safety
 * Usage: navigateTo(router, Routes.HOME)
 */
export const navigateTo = (
  router: { push: (href: Href) => void; replace: (href: Href) => void },
  route: AppRoute,
  replace = false
) => {
  if (replace) {
    router.replace(route);
  } else {
    router.push(route);
  }
};
