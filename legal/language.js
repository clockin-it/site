/**
 * The language of the visit, kept while the visitor walks through the site
 * (same idea as the holding, see holding.js):
 *
 *   ?lang=<pt|en|es>    saves it, in place of the one saved before
 *   no ?lang=           uses the saved one, if any; else the page uses the browser's
 *   a language the site does not have (?lang=fr) is only for that page: not saved
 *   anything invalid    is ignored
 *
 * The language chosen in the menu of a page is saved too. The browser's language is not.
 * "Back" to an address with an older language keeps the one saved since then.
 *
 * Every page with a language calls `visitLang()` once, and `rememberLang()` when the person
 * picks one in the menu. The other functions are pure (the storage is a parameter), for `node --test`.
 */
import { browserStorage } from './holding.js';
import { SUPPORTED_LANGS, baseLang, normalizeLang } from './resolver.js';

export const STORAGE_KEY = 'clockinit.lang';
/** Where the tutorial and the first legal pages saved it, also when nobody had chosen: deleted, never read. */
const OLD_STORAGE_KEY = 'clockinit_lang';

const isSiteLang = (lang) => Boolean(lang) && SUPPORTED_LANGS.includes(baseLang(lang));

/** Saves the language, when the site has it. */
export function rememberLang(input, storage = browserStorage()) {
  const lang = normalizeLang(input);
  if (!isSiteLang(lang)) return;
  try {
    storage?.setItem(STORAGE_KEY, lang);
  } catch {
    // Storage may be full or blocked: the language still works for this page.
  }
}

/** The language of the address (saved for the next pages), else the saved one, else null. */
export function resolveLang(search, storage = browserStorage()) {
  const lang = normalizeLang(new URLSearchParams(search).get('lang'));
  if (lang) {
    rememberLang(lang, storage);
    return lang;
  }
  try {
    return normalizeLang(storage?.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

/** The same address with the language in it. */
export function withLang(href, lang) {
  const url = new URL(href);
  url.searchParams.set('lang', lang);
  return url.href;
}

/**
 * For a page the person came back to: its address with the saved language, or null when
 * there is nothing to change. Opening the address had saved its language, so a different
 * one was chosen after that.
 */
export function hrefOnReturn(href, storage = browserStorage()) {
  const inAddress = normalizeLang(new URL(href).searchParams.get('lang'));
  const saved = resolveLang('', storage);
  if (!isSiteLang(inAddress) || !isSiteLang(saved) || inAddress === saved) return null;
  return withLang(href, saved);
}

/**
 * For a page the browser kept as it was, with no language in its address: whether another
 * language was saved after it was shown in `shown` (null when it used the browser's).
 */
export function savedSince(href, shown, storage = browserStorage()) {
  const saved = resolveLang('', storage);
  return !normalizeLang(new URL(href).searchParams.get('lang')) && isSiteLang(saved) && saved !== shown;
}

/** For the pages: the language of this visit, or null when the page decides (browser language). */
export function visitLang() {
  const fixAddress = () => {
    const href = hrefOnReturn(window.location.href);
    if (href) window.history.replaceState(window.history.state, '', href);
  };
  if (performance.getEntriesByType('navigation')[0]?.type === 'back_forward') fixAddress();
  const lang = resolveLang(window.location.search);
  // "Back" inside the same page (a tab of the manual, a part of the tutorial).
  window.addEventListener('popstate', fixAddress);
  // "Back" to a page the browser kept as it was: it still shows the older language.
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    const href = hrefOnReturn(window.location.href);
    if (href) window.location.replace(href);
    else if (savedSince(window.location.href, lang)) window.location.reload();
  });
  try {
    browserStorage()?.removeItem(OLD_STORAGE_KEY);
  } catch {
    // Blocked storage: nothing to delete.
  }
  return lang;
}
