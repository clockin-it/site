/**
 * The holding the visitor came from, kept while they walk through the site.
 *
 * The admin and the apps link here with ?holding=<slug>. The slug is saved in the
 * browser, so the legal documents and the manual of that holding still show after
 * a click on a link without it:
 *
 *   ?holding=<slug>     saves it, in place of the one saved before
 *   no ?holding=        uses the saved one, if any
 *   ?holding=default    forgets the saved one: back to the standard pages
 *   anything invalid    is ignored
 *
 * Pure functions (the storage is a parameter): the pages and `node --test` use the same code.
 */
import { DEFAULT_FOLDER, normalizeHolding } from './resolver.js';

export const STORAGE_KEY = 'clockinit.holding';

/** The browser's storage, or null where it is blocked. */
export function browserStorage() {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

/** The holding of this visit, or null. Saves the one in the address. */
export function resolveHolding(search, storage = browserStorage()) {
  const param = new URLSearchParams(search).get('holding');
  const slug = normalizeHolding(param);
  // Storage may be full or blocked: the holding of the address still works for this page.
  try {
    if (slug) storage?.setItem(STORAGE_KEY, slug);
    else if (param?.trim().toLowerCase() === DEFAULT_FOLDER) storage?.removeItem(STORAGE_KEY);
    return slug ?? normalizeHolding(storage?.getItem(STORAGE_KEY));
  } catch {
    return slug;
  }
}

/** The same address with the holding in it, so a copied link opens the same page for someone else. */
export function withHolding(href, holding) {
  const url = new URL(href);
  if (holding) url.searchParams.set('holding', holding);
  else url.searchParams.delete('holding');
  return url.href;
}

/** For the pages: the holding of this visit, also written in the address bar. */
export function currentHolding() {
  const holding = resolveHolding(window.location.search);
  window.history.replaceState(window.history.state, '', withHolding(window.location.href, holding));
  return holding;
}
