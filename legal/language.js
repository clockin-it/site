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
 *
 * Pure functions (the storage is a parameter): the pages and `node --test` use the same code.
 */
import { browserStorage } from './holding.js';
import { SUPPORTED_LANGS, baseLang, normalizeLang } from './resolver.js';

export const STORAGE_KEY = 'clockinit.lang';

/** Saves the language, when the site has it. */
export function rememberLang(input, storage = browserStorage()) {
  const lang = normalizeLang(input);
  if (!lang || !SUPPORTED_LANGS.includes(baseLang(lang))) return;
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
