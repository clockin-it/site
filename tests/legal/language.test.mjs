// Unit tests for legal/language.js. Run from the repository root:
//   node --test tests/
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

import { STORAGE_KEY, hrefOnReturn, rememberLang, resolveLang, savedSince, withLang } from '../../legal/language.js';

function fakeStorage(saved) {
  const data = new Map(saved ? [[STORAGE_KEY, saved]] : []);
  return { getItem: (key) => data.get(key) ?? null, setItem: (key, value) => data.set(key, value), saved: () => data.get(STORAGE_KEY) };
}

describe('the language of the visit', () => {
  const cases = [
    // [description, address, saved before, language used, saved after]
    ['the address saves it', '?holding=acme&lang=es', undefined, 'es', 'es'],
    ['the address takes the place of the saved one', '?lang=pt_br', 'es', 'pt-BR', 'pt-BR'],
    ['without it, the saved one is used', '?holding=acme', 'es', 'es', 'es'],
    ['without any, the page decides (browser language)', '', undefined, null, undefined],
    ['a language the site does not have is only for that page', '?lang=fr', 'es', 'fr', 'es'],
    ['an invalid one keeps the saved one', '?lang=<script>', 'es', 'es', 'es'],
    ['an empty one keeps the saved one', '?lang=', 'es', 'es', 'es'],
    ['a saved value that is not a language is not used', '', '<script>', null, '<script>'],
  ];
  for (const [description, search, saved, expected, after] of cases) {
    it(description, () => {
      const storage = fakeStorage(saved);
      assert.equal(resolveLang(search, storage), expected);
      assert.equal(storage.saved(), after);
    });
  }

  it('the one chosen in the menu takes the place of the saved one', () => {
    const storage = fakeStorage('es');
    rememberLang('pt-BR', storage);
    assert.equal(resolveLang('', storage), 'pt-BR');
  });

  it('writes the language in the address and keeps the rest', () => {
    assert.equal(withLang('https://clockin.it/manual/admin/?lang=es&holding=acme#company', 'pt-BR'), 'https://clockin.it/manual/admin/?lang=pt-BR&holding=acme#company');
  });

  it('"back" to an older address keeps the language chosen since then', () => {
    const at = (query) => `https://clockin.it/manual/${query}#company`;
    assert.equal(hrefOnReturn(at('?holding=acme&lang=es'), fakeStorage('pt-BR')), at('?holding=acme&lang=pt-BR'));
    for (const [query, saved] of [['?lang=es', 'es'], ['?lang=es', undefined], ['?lang=es', '<script>'], ['', 'es'], ['?lang=fr', 'es']]) {
      assert.equal(hrefOnReturn(at(query), fakeStorage(saved)), null, `${query} ${saved}`);
    }
  });

  it('"back" to an address without a language notices the one chosen since then', () => {
    const cases = [
      // [address, shown, saved, other language saved since then]
      ['', 'pt-BR', 'en', true],
      ['', null, 'en', true],
      ['', 'en', 'en', false],
      ['', null, undefined, false],
      ['', 'en', '<script>', false],
      ['?lang=es', 'es', 'en', false],
      ['?lang=fr', 'fr', 'en', false],
    ];
    for (const [query, shown, saved, expected] of cases) {
      assert.equal(savedSince(`https://clockin.it/${query}`, shown, fakeStorage(saved)), expected, `${query} ${shown} ${saved}`);
    }
  });

  it('works for the page when the browser blocks the storage', () => {
    const blocked = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } };
    for (const storage of [blocked, null]) {
      assert.equal(resolveLang('?lang=es', storage), 'es');
      assert.equal(resolveLang('', storage), null);
      assert.equal(hrefOnReturn('https://clockin.it/?lang=es', storage), null);
    }
  });
});

describe('every page follows the language of the visit', () => {
  const ROOT = new URL('../../', import.meta.url);
  const read = (path) => readFileSync(new URL(path, ROOT), 'utf8');
  // `old_files` is an archive that no page links to; `legal/vendor` and `assets` are libraries.
  const files = ['404.html', 'index.html', 'meet.html', 'assets/js/home.js', ...['comparison', 'legal', 'manual', 'pages', 'pricing'].flatMap((folder) =>
    readdirSync(new URL(folder, ROOT), { recursive: true }).map((file) => `${folder}/${file}`))]
    .filter((file) => /\.(?:html|js)$/.test(file) && !file.startsWith('legal/vendor/'));

  it('only legal/holding.js and legal/language.js use the storage', () => {
    const using = files.filter((file) => /localStorage|sessionStorage|clockinit_lang/.test(read(file)));
    assert.deepEqual(using.sort(), ['legal/holding.js', 'legal/language.js']);
  });

  it('whoever reads the browser language asks for the language of the visit first', () => {
    const using = files.filter((file) => /navigator\.languages?\b/.test(read(file)));
    assert.deepEqual(using.sort(), ['404.html', 'legal/legal.js', 'manual/shared.js']);
    for (const file of using) assert.match(read(file), /visitLang\(\)/, file);
  });
});
