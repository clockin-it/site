// Tests for the texts of the home page. Run from the repository root:
//   node --test tests/
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { TEXTS } from '../../assets/js/home-texts.js';

const html = readFileSync(new URL('../../index.html', import.meta.url), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
const keys = [...new Set([...html.matchAll(/data-t="([^"]+)"/g)].map((match) => match[1]))].sort();

describe('the texts of the home page', () => {
  for (const lang of ['en', 'es']) {
    it(`has every text in ${lang}, and no text that the page does not use`, () => {
      assert.deepEqual(Object.keys(TEXTS[lang]).sort(), keys);
      for (const key of keys) assert.ok(TEXTS[lang][key].trim(), key);
    });
  }

  it('only marks elements with nothing but text, because the text takes the place of all they have', () => {
    for (const [, key, next] of html.matchAll(/data-t="([^"]+)"[^>]*>[^<]*<(.)/g)) assert.equal(next, '/', key);
  });

  it('has no text without a translation', () => {
    const same = ['ClockIn.IT', 'Manual', '© 2026 ClockIn.IT.']; // the same in the three languages
    const body = html.slice(html.indexOf('<body')).replace(/<script[\s\S]*?<\/script>/g, '');
    const loose = [...body.matchAll(/<[^>]*>([^<]*)/g)]
      .filter(([tag, text]) => text.trim() && !/data-t=/.test(tag))
      .map(([, text]) => text.trim())
      .filter((text) => !same.includes(text));
    assert.deepEqual(loose, []);
  });
});
