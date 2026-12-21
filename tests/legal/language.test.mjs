// Unit tests for legal/language.js. Run from the repository root:
//   node --test tests/
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import { STORAGE_KEY, rememberLang, resolveLang } from '../../legal/language.js';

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

  it('works for the page when the browser blocks the storage', () => {
    const blocked = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } };
    for (const storage of [blocked, null]) {
      assert.equal(resolveLang('?lang=es', storage), 'es');
      assert.equal(resolveLang('', storage), null);
    }
  });
});
