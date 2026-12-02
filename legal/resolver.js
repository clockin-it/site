/**
 * Finds the markdown file of a legal document (privacy policy, terms of use)
 * for a holding and a language.
 *
 * File names: <doc>_<lang>.md, and each folder marks its fallback language
 * with "_default": <doc>_<lang>_default.md (exactly one per document).
 *   legal/default/privacy-policy_en_default.md   <- fallback of the default folder
 *   legal/pilgrims/privacy-policy_pt-BR_default.md
 *
 * Search order, the first file that exists wins (here: holding=pilgrims, lang=pt-BR):
 *
 *   pilgrims/privacy-policy_pt-BR.md  or  _pt-BR_default.md   requested language
 *   pilgrims/privacy-policy_pt.md     or  _pt_default.md      its base language
 *   pilgrims/privacy-policy_<xx>_default.md                   the holding's fallback language
 *   default/  ... same three steps ...                         only when the holding has no file
 *                                                               (folder missing or no "_default")
 *
 * A static host cannot list a folder, so the "_default" file is found by trying
 * each language of SUPPORTED_LANGS. A "_default" file must use one of them.
 *
 * Pure module (no DOM): the page and `node --test` use the same code.
 */

export const DOCUMENTS = Object.freeze(['privacy-policy', 'terms-of-use']);
export const DEFAULT_FOLDER = 'default';
export const FALLBACK_LANG = 'en';
export const DEFAULT_SUFFIX = '_default';

/**
 * Languages a "_default" file may have, in the order they are tried.
 * Adding a language for a holding's fallback = adding it here.
 */
export const SUPPORTED_LANGS = Object.freeze(['en', 'pt-BR', 'pt', 'es']);

/** Folder names under /legal that are not holdings. */
const RESERVED_FOLDERS = new Set([DEFAULT_FOLDER, 'vendor']);
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const MAX_SLUG_LENGTH = 64;

/**
 * Normalizes a language tag to `xx` or `xx-YY`.
 * "pt_br", "PT-br" -> "pt-BR"; "zh-Hant-TW" -> "zh-TW"; invalid -> null.
 */
export function normalizeLang(input) {
  if (typeof input !== 'string') return null;
  const parts = input.trim().replace(/_/g, '-').split('-').filter(Boolean);
  if (parts.length === 0) return null;
  const language = parts[0].toLowerCase();
  if (!/^[a-z]{2,3}$/.test(language)) return null;
  const region = parts.slice(1).find((part) => /^(?:[a-z]{2}|\d{3})$/i.test(part));
  return region ? `${language}-${region.toUpperCase()}` : language;
}

/** "pt-BR" -> "pt". Expects a normalized tag. */
export function baseLang(lang) {
  return lang.split('-')[0];
}

/**
 * Validates the holding slug from the URL. Anything that is not a plain
 * slug (path traversal, spaces, reserved folder names) counts as "no holding".
 */
export function normalizeHolding(input) {
  if (typeof input !== 'string') return null;
  const slug = input.trim().toLowerCase();
  if (!slug || slug.length > MAX_SLUG_LENGTH || !SLUG.test(slug)) return null;
  if (RESERVED_FOLDERS.has(slug)) return null;
  return slug;
}

/**
 * Language to show: the `lang` URL parameter, else the first usable browser
 * language, else English.
 */
export function pickLang(param, browserLangs = []) {
  const fromParam = normalizeLang(param);
  if (fromParam) return fromParam;
  for (const candidate of browserLangs) {
    const lang = normalizeLang(candidate);
    if (lang) return lang;
  }
  return FALLBACK_LANG;
}

/** Ordered list of files to try, without duplicates. */
export function buildCandidates({ doc, holding, lang }) {
  if (!DOCUMENTS.includes(doc)) throw new Error(`Unknown legal document: ${doc}`);
  const slug = normalizeHolding(holding);
  const wanted = normalizeLang(lang) ?? FALLBACK_LANG;
  const requestedLangs = unique([wanted, baseLang(wanted)]);
  const folders = slug ? [slug, DEFAULT_FOLDER] : [DEFAULT_FOLDER];

  const candidates = [];
  for (const folder of folders) {
    // 1. The requested language and its base; the file may be the folder's fallback.
    for (const l of requestedLangs) {
      candidates.push(makeCandidate(folder, doc, l, false));
      candidates.push(makeCandidate(folder, doc, l, true));
    }
    // 2. The folder's fallback language, whichever it is.
    for (const l of SUPPORTED_LANGS) {
      if (!requestedLangs.includes(l)) candidates.push(makeCandidate(folder, doc, l, true));
    }
  }
  return candidates;
}

function makeCandidate(folder, doc, lang, isFolderDefault) {
  const suffix = isFolderDefault ? DEFAULT_SUFFIX : '';
  return { folder, lang, isFolderDefault, path: `${folder}/${doc}_${lang}${suffix}.md` };
}

/**
 * True when the response really is a markdown file. Some hosts answer a
 * missing file with 200 and the site's index.html, so HTML never counts.
 */
export function isMarkdownResponse(response, body) {
  if (!response || !response.ok) return false;
  const type = response.headers?.get?.('content-type') ?? '';
  if (/\btext\/html\b/i.test(type)) return false;
  if (typeof body !== 'string' || body.trim() === '') return false;
  return !/^\s*<(?:!doctype|html|head|body)\b/i.test(body);
}

export class LegalDocumentNotFoundError extends Error {
  constructor(doc, attempts) {
    super(`No file found for legal document "${doc}"`);
    this.name = 'LegalDocumentNotFoundError';
    this.attempts = attempts;
  }
}

/**
 * Fetches the candidates in order and returns the first markdown file found.
 * `baseUrl` is the URL of the /legal/ folder.
 */
export async function resolveDocument({ doc, holding, lang, baseUrl, fetchFn = globalThis.fetch }) {
  const requestedHolding = normalizeHolding(holding);
  const requestedLang = normalizeLang(lang) ?? FALLBACK_LANG;
  const attempts = [];

  for (const candidate of buildCandidates({ doc, holding, lang })) {
    const url = new URL(candidate.path, baseUrl).href;
    let response;
    let body = '';
    try {
      response = await fetchFn(url, { cache: 'no-cache' });
      if (response.ok) body = await response.text();
    } catch (error) {
      attempts.push({ ...candidate, url, outcome: 'network-error' });
      continue;
    }
    if (isMarkdownResponse(response, body)) {
      return {
        doc,
        ...candidate,
        url,
        markdown: body,
        requestedHolding,
        requestedLang,
        isHoldingDocument: candidate.folder !== DEFAULT_FOLDER,
        isRequestedLanguage: baseLang(candidate.lang) === baseLang(requestedLang),
        attempts,
      };
    }
    attempts.push({ ...candidate, url, outcome: response.ok ? 'not-markdown' : `http-${response.status}` });
  }
  throw new LegalDocumentNotFoundError(doc, attempts);
}

/** Query string that keeps holding and language between the legal pages. */
export function buildQuery({ holding, lang }) {
  const params = new URLSearchParams();
  const slug = normalizeHolding(holding);
  const l = normalizeLang(lang);
  if (slug) params.set('holding', slug);
  if (l) params.set('lang', l);
  const query = params.toString();
  return query ? `?${query}` : '';
}

/**
 * Document a link inside the markdown points to, or null.
 * "privacy-policy.html", "./terms-of-use", "privacy-policy.html#x" -> doc name.
 */
export function documentFromHref(href) {
  if (typeof href !== 'string') return null;
  const match = href.trim().match(/^(?:\.\/)?([a-z-]+?)(?:\.html)?(?:[?#].*)?$/);
  return match && DOCUMENTS.includes(match[1]) ? match[1] : null;
}

function unique(list) {
  return [...new Set(list)];
}
