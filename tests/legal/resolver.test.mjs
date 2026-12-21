// Unit tests for legal/resolver.js. Run from the repository root:
//   node --test tests/
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import {
  DOCUMENTS,
  buildCandidates,
  buildQuery,
  documentFromHref,
  isMarkdownResponse,
  LegalDocumentNotFoundError,
  normalizeHolding,
  normalizeLang,
  pickLang,
  resolveDocument,
  SUPPORTED_LANGS,
} from '../../legal/resolver.js';

const LEGAL_DIR = fileURLToPath(new URL('../../legal/', import.meta.url));
const BASE_URL = 'https://clockin.it/legal/';
const SITE_INDEX = '<!doctype html>\n<html class="no-js" lang="en"><head><title>ClockIn.IT</title></head></html>';

/**
 * Fake fetch over a set of files (paths relative to /legal/).
 * By default a missing file answers like the live site without a 404.html:
 * 200 with the home page. `missing: '404'` answers a real 404 instead.
 */
function fakeFetch(files, { missing = 'site-index', failing = [] } = {}) {
  const calls = [];
  const fetchFn = async (url) => {
    const file = url.slice(BASE_URL.length);
    calls.push(file);
    if (failing.includes(file)) throw new TypeError('Failed to fetch');
    if (file in files) return response(200, 'text/markdown; charset=utf-8', files[file]);
    if (missing === '404') return response(404, 'text/html; charset=utf-8', SITE_INDEX);
    return response(200, 'text/html; charset=utf-8', SITE_INDEX);
  };
  return { fetchFn, calls };
}

function response(status, type, body) {
  return {
    ok: status >= 200 && status < 300,
    status,
    headers: { get: (name) => (name.toLowerCase() === 'content-type' ? type : null) },
    text: async () => body,
  };
}

// Same names as the real legal/default folder: English is the folder's fallback.
const DEFAULT_FILES = Object.fromEntries(
  DOCUMENTS.flatMap((doc) => ['en_default', 'pt', 'es'].map((name) => [`default/${doc}_${name}.md`, `# ${doc} default ${name}\n`])),
);

const paths = (candidates) => candidates.map((c) => c.path);

describe('normalizeLang', () => {
  const cases = [
    ['pt-BR', 'pt-BR'],
    ['pt_br', 'pt-BR'],
    ['PT-br', 'pt-BR'],
    [' es ', 'es'],
    ['EN', 'en'],
    ['en-us', 'en-US'],
    ['es-419', 'es-419'],
    ['zh-Hant-TW', 'zh-TW'],
    ['pt-BR;q=0.9', 'pt'],
    ['', null],
    ['   ', null],
    ['x', null],
    ['english', null],
    ['../', null],
    ['p<t>', null],
    [null, null],
    [undefined, null],
    [42, null],
  ];
  for (const [input, expected] of cases) {
    it(`${JSON.stringify(input)} -> ${JSON.stringify(expected)}`, () => {
      assert.equal(normalizeLang(input), expected);
    });
  }
});

describe('normalizeHolding', () => {
  const cases = [
    ['pilgrims', 'pilgrims'],
    ['Pilgrims', 'pilgrims'],
    [' pilgrims ', 'pilgrims'],
    ['acme-foods-2', 'acme-foods-2'],
    ['', null],
    ['default', null],
    ['DEFAULT', null],
    ['vendor', null],
    ['../default', null],
    ['..', null],
    ['pil/grims', null],
    ['pil grims', null],
    ['pilgrims.md', null],
    ['-pilgrims', null],
    ['pilgrims-', null],
    ['pil--grims', null],
    ['pilgrim_s', null],
    ['a'.repeat(65), null],
    [null, null],
  ];
  for (const [input, expected] of cases) {
    it(`${JSON.stringify(input).slice(0, 30)} -> ${JSON.stringify(expected)}`, () => {
      assert.equal(normalizeHolding(input), expected);
    });
  }
});

describe('pickLang', () => {
  it('uses the lang parameter first', () => {
    assert.equal(pickLang('es', ['pt-BR']), 'es');
  });
  it('without the parameter uses the browser language', () => {
    assert.equal(pickLang(null, ['pt-BR', 'en']), 'pt-BR');
  });
  it('an invalid parameter falls back to the browser language', () => {
    assert.equal(pickLang('???', ['es-AR']), 'es-AR');
  });
  it('skips unusable browser languages', () => {
    assert.equal(pickLang(null, ['', 'de-DE']), 'de-DE');
  });
  it('with nothing usable uses English', () => {
    assert.equal(pickLang(null, []), 'en');
    assert.equal(pickLang(undefined), 'en');
  });
});

describe('buildCandidates', () => {
  it('without holding: language, base, then the default folder fallback', () => {
    assert.deepEqual(paths(buildCandidates({ doc: 'privacy-policy', lang: 'pt-BR' })), [
      'default/privacy-policy_pt-BR.md',
      'default/privacy-policy_pt-BR_default.md',
      'default/privacy-policy_pt.md',
      'default/privacy-policy_pt_default.md',
      'default/privacy-policy_en_default.md',
      'default/privacy-policy_es_default.md',
    ]);
  });

  it('with holding: the holding (language, base, its fallback) before the default folder', () => {
    assert.deepEqual(paths(buildCandidates({ doc: 'terms-of-use', holding: 'pilgrims', lang: 'pt-BR' })), [
      'pilgrims/terms-of-use_pt-BR.md',
      'pilgrims/terms-of-use_pt-BR_default.md',
      'pilgrims/terms-of-use_pt.md',
      'pilgrims/terms-of-use_pt_default.md',
      'pilgrims/terms-of-use_en_default.md',
      'pilgrims/terms-of-use_es_default.md',
      'default/terms-of-use_pt-BR.md',
      'default/terms-of-use_pt-BR_default.md',
      'default/terms-of-use_pt.md',
      'default/terms-of-use_pt_default.md',
      'default/terms-of-use_en_default.md',
      'default/terms-of-use_es_default.md',
    ]);
  });

  it('a language without region is not repeated', () => {
    assert.deepEqual(paths(buildCandidates({ doc: 'privacy-policy', lang: 'es' })), [
      'default/privacy-policy_es.md',
      'default/privacy-policy_es_default.md',
      'default/privacy-policy_en_default.md',
      'default/privacy-policy_pt-BR_default.md',
      'default/privacy-policy_pt_default.md',
    ]);
  });

  it('an unsupported language still looks for itself, then for every possible fallback', () => {
    assert.deepEqual(paths(buildCandidates({ doc: 'privacy-policy', lang: 'fr' })), [
      'default/privacy-policy_fr.md',
      'default/privacy-policy_fr_default.md',
      ...SUPPORTED_LANGS.map((l) => `default/privacy-policy_${l}_default.md`),
    ]);
  });

  it('never lists the same file twice and the default folder always ends with its fallbacks', () => {
    for (const lang of ['pt-BR', 'pt', 'en', 'en-US', 'es', 'es-419', 'fr', null]) {
      for (const holding of [null, 'pilgrims']) {
        const list = paths(buildCandidates({ doc: 'privacy-policy', holding, lang }));
        assert.equal(new Set(list).size, list.length, `${holding} ${lang}`);
        assert.ok(list.includes('default/privacy-policy_en_default.md'), `${holding} ${lang}`);
        if (holding) assert.ok(list.indexOf(list.find((p) => p.startsWith('default/'))) > list.findLastIndex((p) => p.startsWith('pilgrims/')));
      }
    }
  });

  it('an invalid holding is ignored (never builds a path outside /legal)', () => {
    const expected = paths(buildCandidates({ doc: 'privacy-policy', lang: 'es' }));
    for (const holding of ['../..', '..%2F..', 'default', 'a/b', 'vendor']) {
      assert.deepEqual(paths(buildCandidates({ doc: 'privacy-policy', holding, lang: 'es' })), expected, holding);
    }
  });

  it('an invalid language is treated as English', () => {
    assert.deepEqual(paths(buildCandidates({ doc: 'privacy-policy', lang: '<script>' })), [
      'default/privacy-policy_en.md',
      'default/privacy-policy_en_default.md',
      'default/privacy-policy_pt-BR_default.md',
      'default/privacy-policy_pt_default.md',
      'default/privacy-policy_es_default.md',
    ]);
  });

  it('rejects an unknown document', () => {
    assert.throws(() => buildCandidates({ doc: 'privacy-police', lang: 'en' }), /Unknown legal document/);
  });
});

describe('isMarkdownResponse', () => {
  it('accepts markdown', () => {
    assert.equal(isMarkdownResponse(response(200, 'text/markdown', '# Title'), '# Title'), true);
  });
  it('accepts markdown served without a content type', () => {
    assert.equal(isMarkdownResponse(response(200, '', '# Title'), '# Title'), true);
  });
  it('rejects 404', () => {
    assert.equal(isMarkdownResponse(response(404, 'text/markdown', '# x'), '# x'), false);
  });
  it('rejects the site home answered with 200 (host without 404.html)', () => {
    assert.equal(isMarkdownResponse(response(200, 'text/html; charset=utf-8', SITE_INDEX), SITE_INDEX), false);
  });
  it('rejects HTML even with a non-HTML content type', () => {
    assert.equal(isMarkdownResponse(response(200, 'text/plain', SITE_INDEX), SITE_INDEX), false);
    assert.equal(isMarkdownResponse(response(200, 'text/plain', '  <html><body>'), '  <html><body>'), false);
  });
  it('rejects an empty file', () => {
    assert.equal(isMarkdownResponse(response(200, 'text/markdown', ' \n'), ' \n'), false);
  });
});

describe('resolveDocument', () => {
  const files = {
    ...DEFAULT_FILES,
    // pilgrims: own privacy policy, Portuguese (Brazil) is its fallback; no terms of use.
    'pilgrims/privacy-policy_pt-BR_default.md': '# Pilgrims pt-BR\n',
    'pilgrims/privacy-policy_es.md': '# Pilgrims es\n',
    // acme: English terms of use without a "_default" file.
    'acme/terms-of-use_en.md': '# Acme terms en\n',
  };

  const scenarios = [
    // [description, doc, holding, lang, expected file]
    ['no holding, pt-BR -> default pt', 'privacy-policy', null, 'pt-BR', 'default/privacy-policy_pt.md'],
    ['no holding, es -> default es', 'privacy-policy', null, 'es', 'default/privacy-policy_es.md'],
    ['no holding, en -> default en (the fallback file)', 'privacy-policy', null, 'en', 'default/privacy-policy_en_default.md'],
    ['no holding, en-US -> default en', 'privacy-policy', null, 'en-US', 'default/privacy-policy_en_default.md'],
    ['no holding, fr -> default fallback (en)', 'privacy-policy', null, 'fr', 'default/privacy-policy_en_default.md'],
    ['holding fallback language asked directly', 'privacy-policy', 'pilgrims', 'pt-BR', 'pilgrims/privacy-policy_pt-BR_default.md'],
    ['holding with another language it has', 'privacy-policy', 'pilgrims', 'es', 'pilgrims/privacy-policy_es.md'],
    ['holding without pt -> holding fallback (pt-BR)', 'privacy-policy', 'pilgrims', 'pt', 'pilgrims/privacy-policy_pt-BR_default.md'],
    ['holding without en -> holding fallback, not default en', 'privacy-policy', 'pilgrims', 'en', 'pilgrims/privacy-policy_pt-BR_default.md'],
    ['holding without fr -> holding fallback', 'privacy-policy', 'pilgrims', 'fr', 'pilgrims/privacy-policy_pt-BR_default.md'],
    ['holding with uppercase slug', 'privacy-policy', 'PILGRIMS', 'pt_br', 'pilgrims/privacy-policy_pt-BR_default.md'],
    ['holding without this document -> default folder', 'terms-of-use', 'pilgrims', 'es', 'default/terms-of-use_es.md'],
    ['holding without "_default" has the language', 'terms-of-use', 'acme', 'en', 'acme/terms-of-use_en.md'],
    ['holding without "_default" lacks the language -> default folder', 'terms-of-use', 'acme', 'es', 'default/terms-of-use_es.md'],
    ['holding that does not exist -> default folder', 'privacy-policy', 'nope', 'es', 'default/privacy-policy_es.md'],
    ['path traversal -> default folder', 'privacy-policy', '../pilgrims', 'pt-BR', 'default/privacy-policy_pt.md'],
  ];

  for (const missing of ['site-index', '404']) {
    for (const [description, doc, holding, lang, expected] of scenarios) {
      it(`${description} (missing file = ${missing})`, async () => {
        const { fetchFn } = fakeFetch(files, { missing });
        const result = await resolveDocument({ doc, holding, lang, baseUrl: BASE_URL, fetchFn });
        assert.equal(result.path, expected);
        assert.equal(result.markdown, files[expected]);
      });
    }
  }

  it('stops at the first file found', async () => {
    const { fetchFn, calls } = fakeFetch(files);
    await resolveDocument({ doc: 'privacy-policy', holding: 'pilgrims', lang: 'pt-BR', baseUrl: BASE_URL, fetchFn });
    assert.deepEqual(calls, ['pilgrims/privacy-policy_pt-BR.md', 'pilgrims/privacy-policy_pt-BR_default.md']);
  });

  it('reports what was requested and what was shown', async () => {
    const { fetchFn } = fakeFetch(files);
    const exact = await resolveDocument({ doc: 'privacy-policy', holding: 'Pilgrims', lang: 'pt_br', baseUrl: BASE_URL, fetchFn });
    assert.equal(exact.requestedHolding, 'pilgrims');
    assert.equal(exact.requestedLang, 'pt-BR');
    assert.equal(exact.isHoldingDocument, true);
    assert.equal(exact.isFolderDefault, true);
    assert.equal(exact.isRequestedLanguage, true);
    assert.equal(exact.lang, 'pt-BR');
    assert.equal(exact.url, 'https://clockin.it/legal/pilgrims/privacy-policy_pt-BR_default.md');

    const fallback = await resolveDocument({ doc: 'privacy-policy', holding: 'pilgrims', lang: 'fr', baseUrl: BASE_URL, fetchFn });
    assert.equal(fallback.isHoldingDocument, true);
    assert.equal(fallback.isRequestedLanguage, false);
    assert.equal(fallback.lang, 'pt-BR');

    const standard = await resolveDocument({ doc: 'terms-of-use', holding: 'pilgrims', lang: 'fr', baseUrl: BASE_URL, fetchFn });
    assert.equal(standard.isHoldingDocument, false);
    assert.equal(standard.path, 'default/terms-of-use_en_default.md');
  });

  it('pt-BR shown as pt counts as the requested language', async () => {
    const { fetchFn } = fakeFetch(DEFAULT_FILES);
    const result = await resolveDocument({ doc: 'privacy-policy', lang: 'pt-BR', baseUrl: BASE_URL, fetchFn });
    assert.equal(result.lang, 'pt');
    assert.equal(result.isRequestedLanguage, true);
  });

  it('a network error on one file moves on to the next', async () => {
    const { fetchFn } = fakeFetch(files, { failing: ['pilgrims/privacy-policy_pt-BR_default.md'] });
    const result = await resolveDocument({ doc: 'privacy-policy', holding: 'pilgrims', lang: 'pt-BR', baseUrl: BASE_URL, fetchFn });
    assert.equal(result.path, 'default/privacy-policy_pt.md');
    assert.ok(result.attempts.some((a) => a.outcome === 'network-error'));
  });

  it('fails with the list of attempts when nothing exists', async () => {
    const { fetchFn } = fakeFetch({});
    await assert.rejects(
      resolveDocument({ doc: 'privacy-policy', lang: 'es', baseUrl: BASE_URL, fetchFn }),
      (error) => {
        assert.ok(error instanceof LegalDocumentNotFoundError);
        assert.deepEqual(error.attempts.map((a) => a.path), paths(buildCandidates({ doc: 'privacy-policy', lang: 'es' })));
        assert.ok(error.attempts.every((a) => a.outcome === 'not-markdown'));
        return true;
      },
    );
  });

  it('only ever requests URLs inside /legal/', async () => {
    const { fetchFn, calls } = fakeFetch({});
    for (const holding of ['../../etc', '%2e%2e', 'a/../../b', 'pilgrims']) {
      await resolveDocument({ doc: 'privacy-policy', holding, lang: '../x', baseUrl: BASE_URL, fetchFn }).catch(() => {});
    }
    for (const call of calls) assert.match(call, /^[a-z0-9-]+\/privacy-policy_[a-zA-Z0-9-]+(?:_default)?\.md$/, call);
  });
});

describe('links between the legal pages', () => {
  it('buildQuery keeps holding and language', () => {
    assert.equal(buildQuery({ holding: 'Pilgrims', lang: 'pt_br' }), '?holding=pilgrims&lang=pt-BR');
    assert.equal(buildQuery({ lang: 'es' }), '?lang=es');
    assert.equal(buildQuery({ holding: '../x', lang: '' }), '');
  });

  it('documentFromHref recognizes links to the other document', () => {
    assert.equal(documentFromHref('privacy-policy.html'), 'privacy-policy');
    assert.equal(documentFromHref('./terms-of-use'), 'terms-of-use');
    assert.equal(documentFromHref('privacy-policy.html#cookies'), 'privacy-policy');
    assert.equal(documentFromHref('terms-of-use.html?lang=es'), 'terms-of-use');
    assert.equal(documentFromHref('https://example.com/privacy-policy.html'), null);
    assert.equal(documentFromHref('mailto:dpo@clockin.it'), null);
    assert.equal(documentFromHref('privacy-police.html'), null);
  });
});

// The files in /legal must follow the naming rule, otherwise they are never found.
describe('files in /legal', () => {
  const FILE_NAME = /^(privacy-policy|terms-of-use)_([a-z]{2,3}(?:-(?:[A-Z]{2}|\d{3}))?)(_default)?\.md$/;
  const folders = readdirSync(LEGAL_DIR).filter((name) => statSync(path.join(LEGAL_DIR, name)).isDirectory() && name !== 'vendor');
  const filesOf = (folder) => readdirSync(path.join(LEGAL_DIR, folder));

  it('default has every document in pt and es, with English as the fallback', () => {
    for (const doc of DOCUMENTS) {
      for (const name of ['en_default', 'pt', 'es']) {
        assert.ok(existsSync(path.join(LEGAL_DIR, 'default', `${doc}_${name}.md`)), `default/${doc}_${name}.md`);
      }
    }
  });

  it('default does not mention Brazilian laws or ordinances (they belong to the folder of a holding)', () => {
    const brazilianLaw = /LGPD|13\.709|671\/2021|portaria|ordinance|ordenanza|\bCLT\b|REP-P|\bAFD\b|eSocial|ANPD|\bCPF\b|\bMTP\b|bra[sz]il/i;
    for (const file of filesOf('default')) {
      const text = readFileSync(path.join(LEGAL_DIR, 'default', file), 'utf8');
      assert.equal(text.match(brazilianLaw)?.[0], undefined, `default/${file}`);
    }
  });

  it('leroymerlin-bra has its own documents in every language, with the Brazilian laws', async () => {
    const fetchFn = async (url) => {
      const file = path.join(LEGAL_DIR, url.slice(BASE_URL.length));
      return existsSync(file) ? response(200, 'text/markdown', readFileSync(file, 'utf8')) : response(404, 'text/html', SITE_INDEX);
    };
    for (const doc of DOCUMENTS) {
      for (const [lang, name] of [['pt-BR', 'pt'], ['pt', 'pt'], ['es', 'es'], ['en-US', 'en_default'], ['fr', 'en_default']]) {
        const own = await resolveDocument({ doc, holding: 'leroymerlin-bra', lang, baseUrl: BASE_URL, fetchFn });
        assert.equal(own.path, `leroymerlin-bra/${doc}_${name}.md`);
        assert.match(own.markdown, /LGPD/);
        assert.match(own.markdown, /671\/2021/);
        const standard = await resolveDocument({ doc, lang, baseUrl: BASE_URL, fetchFn });
        assert.equal(standard.path, `default/${doc}_${name}.md`);
      }
    }
  });

  it('every holding folder name is a valid slug', () => {
    for (const folder of folders.filter((f) => f !== 'default')) {
      assert.equal(normalizeHolding(folder), folder, `invalid holding folder: ${folder}`);
    }
  });

  it('every markdown file follows <doc>_<lang>[_default].md, starts with a title and is not HTML', () => {
    for (const folder of folders) {
      for (const file of filesOf(folder)) {
        const match = file.match(FILE_NAME);
        assert.ok(match, `bad file name: ${folder}/${file}`);
        assert.equal(normalizeLang(match[2]), match[2], `language not normalized: ${folder}/${file}`);
        const text = readFileSync(path.join(LEGAL_DIR, folder, file), 'utf8');
        assert.ok(isMarkdownResponse(response(200, 'text/markdown', text), text), `${folder}/${file}`);
        assert.match(text, /^# \S/, `${folder}/${file} must start with "# Title"`);
      }
    }
  });

  it('each document of a folder has exactly one "_default" file, in a supported language, and no duplicate language', () => {
    for (const folder of folders) {
      for (const doc of DOCUMENTS) {
        const entries = filesOf(folder).map((f) => f.match(FILE_NAME)).filter((m) => m && m[1] === doc);
        if (entries.length === 0) continue;
        const defaults = entries.filter((m) => m[3]);
        assert.equal(defaults.length, 1, `${folder}/${doc}: needs exactly one *_default.md, found ${defaults.length}`);
        assert.ok(SUPPORTED_LANGS.includes(defaults[0][2]), `${folder}/${defaults[0][0]}: "_default" language must be one of ${SUPPORTED_LANGS.join(', ')}`);
        const langs = entries.map((m) => m[2]);
        assert.equal(new Set(langs).size, langs.length, `${folder}/${doc}: same language twice`);
      }
    }
  });
});
