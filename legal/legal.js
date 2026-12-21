// Renders a legal document (markdown) in /legal/<doc>.html.
// Which file is shown is decided by resolver.js; this file only handles the page.
import { marked } from './vendor/marked.esm.js';
import DOMPurify from './vendor/purify.es.js';
import { currentHolding } from './holding.js';
import { rememberLang, resolveLang } from './language.js';
import { LANGUAGE_OPTIONS, languageMenu } from './language-menu.js';
import {
  FALLBACK_LANG,
  baseLang,
  buildQuery,
  documentFromHref,
  normalizeLang,
  pickLang,
  resolveDocument,
} from './resolver.js';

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
const holding = currentHolding();
let lang = pickLang(resolveLang(window.location.search), navigator.languages?.length ? navigator.languages : [navigator.language]);
let loadSequence = 0;

const $ = (selector) => document.querySelector(selector);
const content = $('#legal-content');

function ui(forLang) {
  return UI[baseLang(forLang)] ?? UI[FALLBACK_LANG];
}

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

// Links between the legal pages keep holding and language (the one asked for, not
// the one of a fallback document: the next page saves it); other relative links
// and images are relative to the markdown file's folder.
function fixLinks(root, markdownUrl) {
  for (const anchor of root.querySelectorAll('a[href]')) {
    const href = anchor.getAttribute('href');
    const target = documentFromHref(href);
    if (target) {
      const hash = href.includes('#') ? href.slice(href.indexOf('#')) : '';
      anchor.setAttribute('href', `${target}.html${buildQuery({ holding, lang })}${hash}`);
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
  fixLinks(article, result.url);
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
languageMenu.setup((code) => {
  lang = normalizeLang(code) ?? FALLBACK_LANG;
  rememberLang(lang);
  const url = `${window.location.pathname}${buildQuery({ holding, lang })}${window.location.hash}`;
  window.history.replaceState(null, '', url);
  load();
});
load();
