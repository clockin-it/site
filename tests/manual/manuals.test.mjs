// Checks that every published tab of every manual is complete in all
// languages. Run from the repository root:
//   node --test tests/
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

import { SECTIONS as ADMIN } from '../../manual/admin/sections.js';
import { SECTIONS as APP } from '../../manual/app/sections.js';
import { SECTIONS as APP_ADMIN } from '../../manual/app-admin/sections.js';
import { SECTIONS as KIOSK } from '../../manual/kiosk/sections.js';
import { APPS } from '../../manual/apps.js';
import { DEFAULT_INTEGRATION, HOLDINGS, INTEGRATIONS, integrationOf, markdownFor } from '../../manual/integrations.js';
import { normalizeHolding } from '../../legal/resolver.js';
import { LANGS, pickManualLang } from '../../manual/shared.js';

// A new manual goes here too.
const MANUALS = { admin: ADMIN, 'app-admin': APP_ADMIN, app: APP, kiosk: KIOSK };
const images = (markdown) => [...markdown.matchAll(/!\[([^\]]*)\]\(([^)\s]+)/g)].map(([, alt, src]) => ({ alt, src }));

for (const [manual, SECTIONS] of Object.entries(MANUALS)) {
  const ROOT = new URL(`../../manual/${manual}/`, import.meta.url);
  const read = (lang, id) => readFileSync(new URL(`content/${lang}/${id}.md`, ROOT), 'utf8');

  describe(`${manual} manual tabs`, () => {
    it('have unique ids and a label in every language', () => {
      assert.equal(new Set(SECTIONS.map((s) => s.id)).size, SECTIONS.length);
      for (const section of SECTIONS) for (const lang of LANGS) assert.ok(section.label[lang], `${section.id} ${lang}`);
    });

    for (const { id } of SECTIONS.filter((section) => section.ready)) {
      it(`${id}: every image exists and is described, in every language`, () => {
        for (const integration of Object.keys(INTEGRATIONS)) for (const lang of LANGS) {
          const found = images(markdownFor(read(lang, id), integration));
          assert.ok(found.length > 0, `${lang} ${integration}: no images`);
          for (const { alt, src } of found) {
            assert.ok(alt.trim(), `${lang}/${src}: no description`);
            assert.ok(existsSync(new URL(`images/${lang}/${src}`, ROOT)), `${lang}/${src}: missing file`);
          }
        }
      });

      it(`${id}: the languages have the same parts and the same images`, () => {
        const shape = (lang, integration) => {
          const markdown = markdownFor(read(lang, id), integration);
          return { parts: markdown.match(/^## /gm)?.length, steps: markdown.match(/^\d+\. /gm)?.length, images: images(markdown).map((i) => i.src) };
        };
        for (const integration of Object.keys(INTEGRATIONS)) for (const lang of LANGS) assert.deepEqual(shape(lang, integration), shape('pt', integration), `${lang} ${integration}`);
      });
    }
  });
}

describe('the name of the manual on top of the page', () => {
  for (const manual of Object.keys(MANUALS)) {
    it(`${manual}: is the app of its card, in every language`, () => {
      const script = readFileSync(new URL(`../../manual/${manual}/${manual}.js`, import.meta.url), 'utf8');
      const app = APPS.find(({ id }) => id === script.match(/app: '([^']+)'/)?.[1]);
      assert.equal(app?.href, `${manual}/`);
      for (const lang of LANGS) assert.ok(app.name[lang], lang);
    });
  }
});

for (const manual of ['admin', 'app-admin']) describe(`links between the tabs of the ${manual} manual`, () => {
  for (const lang of LANGS) for (const { id } of MANUALS[manual]) {
    it(`${lang}/${id}: a link has the full name of the tab, as in the list`, () => {
      const markdown = readFileSync(new URL(`../../manual/${manual}/content/${lang}/${id}.md`, import.meta.url), 'utf8');
      for (const [, text, to, htmlTo, htmlText] of markdown.matchAll(/\[([^\]]+)\]\(#([\w-]+)\)|<a href="#([\w-]+)">([^<]+)<\/a>/g)) {
        const tab = MANUALS[manual].find((section) => section.id === (to ?? htmlTo));
        assert.equal((text ?? htmlText).replace(/\.$/, ''), tab?.label[lang]);
      }
    });
  }
});

for (const [manual, count] of [['admin', 12], ['app-admin', 10], ['app', 9]]) describe(`the path of the ${manual} manual`, () => {
  it('has the same boxes, in the same order, in every language and integration', () => {
    const boxes = (lang, integration) => {
      const markdown = readFileSync(new URL(`../../manual/${manual}/content/${lang}/where-to-start.md`, import.meta.url), 'utf8');
      const flow = markdownFor(markdown, integration).match(/<div class="flow">[\s\S]*?<\/div>/)[0];
      assert.doesNotMatch(flow, /\n\s*\n/, 'an empty line ends the drawing');
      return [...flow.matchAll(/<li\b[^>]*><a href="([^"]+)">/g)].map(([, href]) => href.replace(/lang=[\w-]+/, ''));
    };
    assert.equal(boxes('pt', DEFAULT_INTEGRATION).length, count);
    for (const integration of Object.keys(INTEGRATIONS)) for (const lang of LANGS) assert.deepEqual(boxes(lang, integration), boxes('pt', DEFAULT_INTEGRATION), `${lang} ${integration}`);
  });
});

describe('integrations of the manual', () => {
  it('every holding is a valid slug and has a known integration; any other uses the standard manual', () => {
    for (const [holding, integration] of Object.entries(HOLDINGS)) {
      assert.equal(normalizeHolding(holding), holding);
      assert.ok(Object.hasOwn(INTEGRATIONS, integration) && integration !== DEFAULT_INTEGRATION, `${holding}: ${integration}`);
      assert.equal(integrationOf(holding), integration);
    }
    for (const holding of [null, undefined, '', 'acme', 'constructor']) assert.equal(integrationOf(holding), 'system', String(holding));
  });

  const TEXT = 'All\n\n<!-- only: system -->\nTyped\n\n<!-- only: wfs successfactors -->\nFrom {provider}\n\n<!-- only: wfs -->\nW\n<!-- end -->\n\nEnd';
  it('keeps the parts of the integration and what is for everyone', () => {
    assert.equal(markdownFor(TEXT, 'system'), 'All\n\nTyped\n\nEnd');
    assert.equal(markdownFor(TEXT, 'wfs'), 'All\n\nFrom WFS\n\nW\n\nEnd');
    assert.equal(markdownFor(TEXT, 'successfactors'), 'All\n\nFrom SuccessFactors\n\nEnd');
  });

  it('refuses a wrong mark', () => {
    for (const text of ['<!-- only: sap -->\nx\n<!-- end -->', '<!-- only: wfs -->\nx', '<!-- end -->', '<!--only: wfs-->\nx', 'x {provider}']) {
      assert.throws(() => markdownFor(text, 'system'), Error, text);
    }
    assert.equal(markdownFor('a <!-- another comment --> b', 'system'), 'a <!-- another comment --> b');
  });
});

describe('manual language', () => {
  it('uses the URL first, then the browser, then English', () => {
    assert.equal(pickManualLang('es', ['pt-BR']), 'es');
    assert.equal(pickManualLang('pt_BR'), 'pt');
    assert.equal(pickManualLang('pt-BR', ['en']), 'pt');
    assert.equal(pickManualLang(null, ['es-MX']), 'es');
    assert.equal(pickManualLang('fr', ['pt-BR']), 'en');
    assert.equal(pickManualLang(null, ['fr']), 'en');
  });
});
