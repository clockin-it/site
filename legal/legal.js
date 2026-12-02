// Renders a legal document (markdown) in /legal/<doc>.html.
// Which file is shown is decided by resolver.js; this file only handles the page.
import { marked } from './vendor/marked.esm.js';
import DOMPurify from './vendor/purify.es.js';
import {
  FALLBACK_LANG,
  baseLang,
  buildQuery,
  documentFromHref,
  normalizeHolding,
  normalizeLang,
  pickLang,
  resolveDocument,
} from './resolver.js';

// Flags are SVG, not emoji: Windows shows flag emoji as letters ("BR").
const FLAGS = {
  br: '<rect width="28" height="20" fill="#009c3b"/><path d="M14 2.6 25.4 10 14 17.4 2.6 10Z" fill="#ffdf00"/><circle cx="14" cy="10" r="4.4" fill="#002776"/><path d="M9.8 9.2a9 9 0 0 1 8.4 1.9" fill="none" stroke="#fff" stroke-width=".8"/>',
  us: '<rect width="28" height="20" fill="#fff"/><path d="M0 0h28v1.54H0zm0 3.08h28v1.54H0zm0 3.08h28v1.54H0zm0 3.07h28v1.54H0zm0 3.08h28v1.54H0zm0 3.08h28v1.54H0zm0 3.07h28V20H0z" fill="#b22234"/><rect width="12" height="10.77" fill="#3c3b6e"/><g fill="#fff"><circle cx="2" cy="2" r=".6"/><circle cx="6" cy="2" r=".6"/><circle cx="10" cy="2" r=".6"/><circle cx="4" cy="4.4" r=".6"/><circle cx="8" cy="4.4" r=".6"/><circle cx="2" cy="6.8" r=".6"/><circle cx="6" cy="6.8" r=".6"/><circle cx="10" cy="6.8" r=".6"/><circle cx="4" cy="9.2" r=".6"/><circle cx="8" cy="9.2" r=".6"/></g>',
  es: '<rect width="28" height="20" fill="#aa151b"/><rect y="5" width="28" height="10" fill="#f1bf00"/>',
};

const LANGUAGE_OPTIONS = [
  { code: 'pt-BR', short: 'PT', name: 'Português', flag: 'br' },
  { code: 'en', short: 'EN', name: 'English', flag: 'us' },
  { code: 'es', short: 'ES', name: 'Español', flag: 'es' },
];

const UI = {
  en: {
    language: 'Language',
    loading: 'Loading…',
    error: 'We could not load this document. Please try again in a few minutes.',
    retry: 'Try again',
  },
  pt: {
    language: 'Idioma',
    loading: 'Carregando…',
    error: 'Não foi possível carregar este documento. Tente novamente em alguns minutos.',
    retry: 'Tentar novamente',
  },
  es: {
    language: 'Idioma',
    loading: 'Cargando…',
    error: 'No pudimos cargar este documento. Inténtelo de nuevo en unos minutos.',
    retry: 'Intentar de nuevo',
  },
};

const LEGAL_BASE_URL = new URL('./', import.meta.url);
const doc = document.documentElement.dataset.doc;
const params = new URLSearchParams(window.location.search);
const holding = normalizeHolding(params.get('holding'));
let lang = pickLang(params.get('lang'), navigator.languages?.length ? navigator.languages : [navigator.language]);
let loadSequence = 0;

const $ = (selector) => document.querySelector(selector);
const content = $('#legal-content');

function ui(forLang) {
  return UI[baseLang(forLang)] ?? UI[FALLBACK_LANG];
}

function flagSvg(flag) {
  return `<svg class="legal-flag" viewBox="0 0 28 20" width="21" height="15" aria-hidden="true">${FLAGS[flag]}</svg>`;
}

// Language menu: a button that opens a list of flags + codes (same look as the main site).
const languageMenu = {
  root: $('#legal-language'),
  button: $('#legal-language-button'),
  list: $('#legal-language-list'),
  current: null,

  setup() {
    for (const option of LANGUAGE_OPTIONS) {
      const item = document.createElement('li');
      item.id = `legal-language-${option.code}`;
      item.setAttribute('role', 'option');
      item.dataset.code = option.code;
      item.lang = option.code;
      item.title = option.name;
      item.innerHTML = `${flagSvg(option.flag)}<span>${option.short}</span>`;
      item.addEventListener('click', () => this.choose(option.code));
      this.list.append(item);
    }
    this.button.addEventListener('click', () => (this.isOpen() ? this.close() : this.open()));
    this.button.addEventListener('keydown', (event) => {
      if (['ArrowDown', 'ArrowUp'].includes(event.key)) {
        event.preventDefault();
        this.open();
      }
    });
    this.list.addEventListener('keydown', (event) => this.onListKey(event));
    document.addEventListener('click', (event) => {
      if (!this.root.contains(event.target)) this.close(false);
    });
  },

  isOpen() {
    return !this.list.hidden;
  },

  open() {
    this.list.hidden = false;
    this.button.setAttribute('aria-expanded', 'true');
    this.focusItem(this.items().findIndex((item) => item.dataset.code === this.current));
  },

  close(returnFocus = true) {
    if (!this.isOpen()) return;
    this.list.hidden = true;
    this.button.setAttribute('aria-expanded', 'false');
    if (returnFocus) this.button.focus();
  },

  items() {
    return [...this.list.children];
  },

  focusItem(index) {
    const items = this.items();
    const item = items[(index + items.length) % items.length] ?? items[0];
    items.forEach((i) => i.classList.toggle('is-active', i === item));
    this.list.setAttribute('aria-activedescendant', item.id);
    this.list.focus();
  },

  onListKey(event) {
    const items = this.items();
    const index = items.findIndex((item) => item.classList.contains('is-active'));
    const keys = {
      ArrowDown: () => this.focusItem(index + 1),
      ArrowUp: () => this.focusItem(index - 1),
      Home: () => this.focusItem(0),
      End: () => this.focusItem(items.length - 1),
      Enter: () => this.choose(items[index].dataset.code),
      ' ': () => this.choose(items[index].dataset.code),
      Escape: () => this.close(),
      Tab: () => this.close(false),
    };
    if (!keys[event.key]) return;
    if (event.key !== 'Tab') event.preventDefault();
    keys[event.key]();
  },

  choose(code) {
    this.close();
    if (code === this.current) return;
    lang = normalizeLang(code) ?? FALLBACK_LANG;
    const url = `${window.location.pathname}${buildQuery({ holding, lang })}${window.location.hash}`;
    window.history.replaceState(null, '', url);
    load();
  },

  show(code, label) {
    const option = LANGUAGE_OPTIONS.find((o) => o.code === code);
    if (!option) return;
    this.current = code;
    this.button.innerHTML = `${flagSvg(option.flag)}<span>${option.short}</span><svg class="legal-chevron" viewBox="0 0 10 6" width="10" height="6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    this.button.setAttribute('aria-label', `${label}: ${option.name}`);
    this.button.title = label;
    this.list.setAttribute('aria-label', label);
    for (const item of this.items()) item.setAttribute('aria-selected', String(item.dataset.code === code));
  },
};

function syncSelector(shownLang) {
  const pick = (l) => LANGUAGE_OPTIONS.find((o) => baseLang(o.code) === baseLang(l));
  const option = pick(lang) ?? pick(shownLang);
  if (option) languageMenu.show(option.code, ui(shownLang).language);
}

function showLoading() {
  content.setAttribute('aria-busy', 'true');
  content.replaceChildren(Object.assign(document.createElement('p'), {
    className: 'legal-status',
    textContent: ui(lang).loading,
  }));
}

function showError(error) {
  console.error('[legal]', error);
  const texts = ui(lang);
  const message = Object.assign(document.createElement('p'), { className: 'legal-status', textContent: texts.error });
  const retry = Object.assign(document.createElement('button'), { type: 'button', className: 'legal-retry', textContent: texts.retry });
  retry.addEventListener('click', load);
  content.replaceChildren(message, retry);
  content.removeAttribute('aria-busy');
}

// Links between the legal pages keep holding and language; other relative
// links and images are relative to the markdown file's folder.
function fixLinks(root, markdownUrl, shownLang) {
  for (const anchor of root.querySelectorAll('a[href]')) {
    const href = anchor.getAttribute('href');
    const target = documentFromHref(href);
    if (target) {
      const hash = href.includes('#') ? href.slice(href.indexOf('#')) : '';
      anchor.setAttribute('href', `${target}.html${buildQuery({ holding, lang: shownLang })}${hash}`);
      continue;
    }
    if (href.startsWith('#') || /^(?:mailto|tel):/i.test(href)) continue;
    const absolute = new URL(href, markdownUrl);
    anchor.setAttribute('href', absolute.href);
    if (absolute.origin !== window.location.origin) {
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
    }
  }
  for (const image of root.querySelectorAll('img[src]')) {
    image.setAttribute('src', new URL(image.getAttribute('src'), markdownUrl).href);
    image.loading = 'lazy';
  }
}

function showDocument(result) {
  const html = DOMPurify.sanitize(marked.parse(result.markdown, { gfm: true }));
  const article = document.createElement('div');
  article.innerHTML = html;
  fixLinks(article, result.url, result.lang);
  for (const table of article.querySelectorAll('table')) {
    const wrapper = Object.assign(document.createElement('div'), { className: 'legal-table' });
    table.replaceWith(wrapper);
    wrapper.append(table);
  }

  content.replaceChildren(...article.childNodes);
  content.removeAttribute('aria-busy');
  document.documentElement.lang = result.lang;

  const heading = content.querySelector('h1');
  if (heading) {
    const title = heading.textContent.trim();
    document.title = /clockin/i.test(title) ? title : `${title} · ClockIn.IT`;
  }

  syncSelector(result.lang);
}

async function load() {
  const sequence = ++loadSequence;
  syncSelector(lang);
  showLoading();
  try {
    const result = await resolveDocument({ doc, holding, lang, baseUrl: LEGAL_BASE_URL });
    if (sequence === loadSequence) showDocument(result);
  } catch (error) {
    if (sequence === loadSequence) showError(error);
  }
}

$('#legal-year').textContent = String(new Date().getFullYear());
languageMenu.setup();
load();
