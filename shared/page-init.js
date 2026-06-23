import { injectNavigation } from './navigation.js';

/**
 * Common page initialization logic shared across all pages.
 * Call this once per page to set up shared components.
 */
export function initPage() {
  injectNavigation();
}
