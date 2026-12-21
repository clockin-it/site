// Language handling shared by the manual pages.
import { rememberLang, resolveLang } from '../legal/language.js';
import { languageMenu } from '../legal/language-menu.js';
import { baseLang, pickLang } from '../legal/resolver.js';

export const LANGS = ['pt', 'en', 'es'];
const LABEL = { pt: 'Idioma', en: 'Language', es: 'Idioma' };
/** The codes used in `<html lang>` and in the `lang` URL parameter, as in the legal pages. */
export const LANG_CODE = { pt: 'pt-BR', en: 'en', es: 'es' };

/** Same rule as the legal pages: the language of the visit (`lang` URL parameter, else the saved one), else the browser language; English when there is no manual in it. */
export function pickManualLang(param, browserLangs = []) {
  const lang = baseLang(pickLang(param, browserLangs));
  return LANGS.includes(lang) ? lang : 'en';
}

export function currentLang() {
  return pickManualLang(resolveLang(window.location.search), navigator.languages ?? [navigator.language]);
}

/** Saves the language for the next pages and writes it in the URL, keeping the open tab, so the link can be shared. */
export function saveLang(lang) {
  rememberLang(LANG_CODE[lang]);
  const url = new URL(window.location.href);
  url.searchParams.set('lang', LANG_CODE[lang]);
  window.history.replaceState(null, '', url);
}

/** The same language menu as the legal pages. `onChange` receives 'pt', 'en' or 'es'. */
export function setupLanguageMenu(onChange) {
  languageMenu.setup((code) => onChange(baseLang(code)));
}

export function showLanguage(lang) {
  languageMenu.show(LANG_CODE[lang], LABEL[lang]);
}

/** Fills every `[data-t]` element and the page language. */
export function applyTexts(texts, lang) {
  document.documentElement.lang = LANG_CODE[lang];
  for (const element of document.querySelectorAll('[data-t]')) element.textContent = texts[element.dataset.t];
}
