// The home page in the language of the visit, with the same menu as the manual and the legal pages.
import { resolveHolding } from '../../legal/holding.js';
import { applyTexts, currentLang, saveLang, setupLanguageMenu, showLanguage } from '../../manual/shared.js';
import { TEXTS } from './home-texts.js';

const pt = Object.fromEntries([...document.querySelectorAll('[data-t]')].map((element) => [element.dataset.t, element.textContent]));

function show(lang) {
  applyTexts(lang === 'pt' ? pt : TEXTS[lang], lang);
  showLanguage(lang);
}

resolveHolding(window.location.search);
setupLanguageMenu((lang) => {
  saveLang(lang);
  show(lang);
  // The cards have another height now: Isotope places them again (it starts when the page has loaded).
  const grids = window.jQuery('.grid').filter((_, grid) => window.jQuery(grid).data('isotope'));
  if (grids.length) grids.isotope('layout');
});
show(currentLang());
