// Unit tests for legal/holding.js. Run from the repository root:
//   node --test tests/
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import { STORAGE_KEY, resolveHolding, withHolding } from '../../legal/holding.js';

function fakeStorage(saved) {
  const data = new Map(saved ? [[STORAGE_KEY, saved]] : []);
  return { getItem: (key) => data.get(key) ?? null, setItem: (key, value) => data.set(key, value), removeItem: (key) => data.delete(key), saved: () => data.get(STORAGE_KEY) };
}

describe('the holding of the visit', () => {
  const cases = [
    // [description, address, saved before, holding used, saved after]
    ['the address saves it', '?holding=acme-foods&lang=es', undefined, 'acme-foods', 'acme-foods'],
    ['the address takes the place of the saved one', '?holding=Acme', 'pilgrims', 'acme', 'acme'],
    ['without it, the saved one is used', '?lang=es', 'pilgrims', 'pilgrims', 'pilgrims'],
    ['without any, there is no holding', '', undefined, null, undefined],
    ['"default" forgets the saved one', '?holding=default', 'pilgrims', null, undefined],
    ['an invalid one keeps the saved one', '?holding=../x', 'pilgrims', 'pilgrims', 'pilgrims'],
    ['an empty one keeps the saved one', '?holding=', 'pilgrims', 'pilgrims', 'pilgrims'],
    ['a saved value that is not a slug is not used', '', '<script>', null, '<script>'],
  ];
  for (const [description, search, saved, expected, after] of cases) {
    it(description, () => {
      const storage = fakeStorage(saved);
      assert.equal(resolveHolding(search, storage), expected);
      assert.equal(storage.saved(), after);
    });
  }

  it('works for the page when the browser blocks the storage', () => {
    const blocked = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); }, removeItem() { throw new Error('blocked'); } };
    for (const storage of [blocked, null]) {
      assert.equal(resolveHolding('?holding=acme', storage), 'acme');
      assert.equal(resolveHolding('', storage), null);
    }
  });

  it('writes the holding in the address and keeps the rest', () => {
    assert.equal(withHolding('https://clockin.it/manual/admin/?lang=es#company', 'acme'), 'https://clockin.it/manual/admin/?lang=es&holding=acme#company');
    assert.equal(withHolding('https://clockin.it/manual/?holding=default&lang=es', null), 'https://clockin.it/manual/?lang=es');
  });
});
