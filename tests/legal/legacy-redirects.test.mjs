// Unit tests for legal/legacy-redirects.js. Run from the repository root:
//   node --test tests/
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { legacyRedirectTarget } from '../../legal/legacy-redirects.js';

const read = (file) => readFileSync(new URL(`../../${file}`, import.meta.url), 'utf8');

describe('legacyRedirectTarget', () => {
  const privacy = [
    '/politicaPrivacidade',
    '/politicaPrivacidade/',
    '/politicaPrivacidade/index.html',
    '/politicaPrivacidade/privacyPolicy.html',
    '/politicaPrivacidade/politicaDemo.html',
    '/politicaPrivacidade/politicaPrivacidad.html',
    '/politicaPrivacidade.html',
    '/pages/politicaPrivacidade/',
    '/pages/politicaPrivacidade/OLD_privacyPolicy.html',
    '/PAGES/POLITICAPRIVACIDADE/',
    '//pages//politicaPrivacidade/',
  ];
  for (const path of privacy) {
    it(`sends ${path} to the privacy policy`, () => {
      assert.equal(legacyRedirectTarget(path), '/legal/privacy-policy');
    });
  }

  const terms = ['/termosUso', '/termosUso/', '/termosUso/index.html', '/pages/termosUso/', '/pages/termosUso/script.js', '/termosuso.html'];
  for (const path of terms) {
    it(`sends ${path} to the terms of use`, () => {
      assert.equal(legacyRedirectTarget(path), '/legal/terms-of-use');
    });
  }

  it('keeps the query string and the hash', () => {
    assert.equal(
      legacyRedirectTarget('/pages/termosUso/', '?holding=pilgrims&lang=pt', '#section-3'),
      '/legal/terms-of-use?holding=pilgrims&lang=pt#section-3',
    );
  });

  it('decodes the path', () => {
    assert.equal(legacyRedirectTarget('/pages/%70oliticaPrivacidade/'), '/legal/privacy-policy');
    assert.equal(legacyRedirectTarget('/termosUso/%E0%A4%A'), '/legal/terms-of-use');
  });

  const others = [
    '',
    '/',
    '/legal/privacy-policy',
    '/pages/tutorial/',
    '/politicaPrivacidadeNova/',
    '/termosUsoX',
    '/old_files/old_termos.html',
    '/x/pages/termosUso/',
    undefined,
  ];
  for (const path of others) {
    it(`leaves ${JSON.stringify(path)} alone`, () => {
      assert.equal(legacyRedirectTarget(path, '?a=1', '#b'), null);
    });
  }
});

describe('redirect pages', () => {
  it('404.html uses the module with an absolute URL', () => {
    assert.match(read('404.html'), /from '\/legal\/legacy-redirects\.js'/);
  });

  for (const [file, target] of [
    ['pages/politicaPrivacidade/index.html', '/legal/privacy-policy'],
    ['pages/termosUso/index.html', '/legal/terms-of-use'],
  ]) {
    it(`${file} redirects to ${target}, with and without JavaScript`, () => {
      const html = read(file);
      assert.ok(html.includes(`location.replace('${target}' + window.location.search`));
      assert.ok(html.includes(`content="0; url=${target}"`));
      assert.equal(legacyRedirectTarget(`/${file}`), target);
    });
  }
});
