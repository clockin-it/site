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
        for (const lang of LANGS) {
          const found = images(read(lang, id));
          assert.ok(found.length > 0, `${lang}: no images`);
          for (const { alt, src } of found) {
            assert.ok(alt.trim(), `${lang}/${src}: no description`);
            assert.ok(existsSync(new URL(`images/${lang}/${src}`, ROOT)), `${lang}/${src}: missing file`);
          }
        }
      });

      it(`${id}: the languages have the same parts and the same images`, () => {
        const shape = (lang) => {
          const markdown = read(lang, id);
          return { parts: markdown.match(/^## /gm)?.length, steps: markdown.match(/^\d+\. /gm)?.length, images: images(markdown).map((i) => i.src) };
        };
        for (const lang of LANGS) assert.deepEqual(shape(lang), shape('pt'), lang);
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

describe('links between the tabs of the admin manual', () => {
  for (const lang of LANGS) for (const { id } of ADMIN) {
    it(`${lang}/${id}: a link has the full name of the tab, as in the list`, () => {
      const markdown = readFileSync(new URL(`../../manual/admin/content/${lang}/${id}.md`, import.meta.url), 'utf8');
      for (const [, text, to, htmlTo, htmlText] of markdown.matchAll(/\[([^\]]+)\]\(#([\w-]+)\)|<a href="#([\w-]+)">([^<]+)<\/a>/g)) {
        const tab = ADMIN.find((section) => section.id === (to ?? htmlTo));
        assert.equal((text ?? htmlText).replace(/\.$/, ''), tab?.label[lang]);
      }
    });
  }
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
