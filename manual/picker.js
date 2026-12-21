// First page of the manual: the person chooses which app they want to learn.
import { currentHolding } from '../legal/holding.js';
import { buildQuery } from '../legal/resolver.js';
import { APPS, appIcon } from './apps.js';
import { LANG_CODE, applyTexts, currentLang, saveLang, setupLanguageMenu, showLanguage } from './shared.js';

const TEXTS = {
  pt: {
    page: 'Manual',
    title: 'Qual manual você quer ver?',
    intro: 'Clique no aplicativo que você usa.',
    open: 'Abrir manual',
    soon: 'Em breve',
  },
  en: {
    page: 'Manual',
    title: 'Which manual do you want to see?',
    intro: 'Click the app you use.',
    open: 'Open manual',
    soon: 'Coming soon',
  },
  es: {
    page: 'Manual',
    title: '¿Qué manual quiere ver?',
    intro: 'Haga clic en la aplicación que usa.',
    open: 'Abrir manual',
    soon: 'Próximamente',
  },
};

const holding = currentHolding();

function card(app, lang) {
  const item = document.createElement('li');
  const box = document.createElement(app.href ? 'a' : 'div');
  box.className = app.href ? 'card' : 'card card-soon';
  if (app.href) box.href = `${app.href}${buildQuery({ holding, lang: LANG_CODE[lang] })}`;
  box.innerHTML = `${appIcon(app, 56, 'card-icon')}
    <strong class="card-name">${app.name[lang]}</strong>
    <span class="card-about">${app.about[lang]}</span>
    <span class="card-action">${app.href ? TEXTS[lang].open : TEXTS[lang].soon}</span>`;
  item.append(box);
  return item;
}

function show(lang) {
  applyTexts(TEXTS[lang], lang);
  document.title = `${TEXTS[lang].page} · ClockIn.IT`;
  document.querySelector('#cards').replaceChildren(...APPS.map((app) => card(app, lang)));
  showLanguage(lang);
}

document.querySelector('#year').textContent = String(new Date().getFullYear());
setupLanguageMenu((lang) => {
  saveLang(lang);
  show(lang);
});
show(currentLang());
