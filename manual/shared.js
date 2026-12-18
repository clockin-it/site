// Language handling shared by the manual pages.
import { baseLang, normalizeLang } from '../legal/resolver.js';

export const LANGS = ['pt', 'en', 'es'];
const NAMES = { pt: 'Português', en: 'English', es: 'Español' };
const HTML_LANG = { pt: 'pt-BR', en: 'en', es: 'es' };

/** The `lang` URL parameter, else the first browser language the manual has, else English. */
export function pickManualLang(param, browserLangs = []) {
  for (const candidate of [param, ...browserLangs]) {
    const lang = normalizeLang(candidate);
    if (lang && LANGS.includes(baseLang(lang))) return baseLang(lang);
  }
  return 'en';
}

export function currentLang() {
  return pickManualLang(new URLSearchParams(window.location.search).get('lang'), navigator.languages ?? [navigator.language]);
}

/** Writes the language in the URL, keeping the open tab, so the link can be shared. */
export function saveLang(lang) {
  const url = new URL(window.location.href);
  url.searchParams.set('lang', lang);
  window.history.replaceState(null, '', url);
}

/** Draws one button per language and marks the one in use. */
export function setupLanguageButtons(root, lang, onChange) {
  root.replaceChildren(...LANGS.map((code) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.lang = HTML_LANG[code];
    button.title = NAMES[code];
    button.setAttribute('aria-label', NAMES[code]);
    button.setAttribute('aria-pressed', String(code === lang));
    button.innerHTML = `<span class="lang-long">${NAMES[code]}</span><span class="lang-short">${code.toUpperCase()}</span>`;
    button.addEventListener('click', () => onChange(code));
    return button;
  }));
}

/** Fills every `[data-t]` element and the page language. */
export function applyTexts(texts, lang) {
  document.documentElement.lang = HTML_LANG[lang];
  for (const element of document.querySelectorAll('[data-t]')) element.textContent = texts[element.dataset.t];
}
