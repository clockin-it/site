/**
 * Old addresses of the legal documents, from before /legal/:
 *
 *   /politicaPrivacidade/...        (first site, any file in the folder)
 *   /termosUso/...
 *   /pages/politicaPrivacidade/...  (i18n pages, until /legal/ replaced them)
 *   /pages/termosUso/...
 *
 * The two index pages under /pages/ are kept as redirect stubs (they work
 * without JavaScript). Every other old path no longer exists, so the root
 * 404.html calls legacyRedirectTarget() and moves the visitor to the new page.
 *
 * Pure module (no DOM): 404.html and `node --test` use the same code.
 */

const LEGACY_PATHS = Object.freeze([
  { pattern: /^\/(?:pages\/)?politicaprivacidade(?:\/|\.html$|$)/, target: '/legal/privacy-policy' },
  { pattern: /^\/(?:pages\/)?termosuso(?:\/|\.html$|$)/, target: '/legal/terms-of-use' },
]);

/**
 * New address for an old legal document URL, keeping its query string and hash
 * (e.g. ?holding=... or ?lang=...), or null when the path is not an old one.
 *
 * @param {string} pathname  location.pathname
 * @param {string} [search]  location.search, with its "?"
 * @param {string} [hash]    location.hash, with its "#"
 * @returns {string|null}
 */
export function legacyRedirectTarget(pathname, search = '', hash = '') {
  let path;
  try {
    path = decodeURIComponent(String(pathname || ''));
  } catch {
    path = String(pathname || '');
  }
  path = path.toLowerCase().replace(/\/{2,}/g, '/');
  const match = LEGACY_PATHS.find((entry) => entry.pattern.test(path));
  return match ? match.target + (search || '') + (hash || '') : null;
}
