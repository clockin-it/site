// First page of the manual: the person chooses which app they want to learn.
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

// An app without `href` shows as "coming soon".
const APPS = [
  {
    href: 'admin/',
    icon: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    name: { pt: 'Admin Web', en: 'Web Admin', es: 'Admin Web' },
    about: {
      pt: 'O sistema que o RH abre no computador.',
      en: 'The system HR opens on the computer.',
      es: 'El sistema que RR. HH. abre en la computadora.',
    },
  },
  {
    href: 'app-admin/',
    icon: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M10 12l1.5 1.5L14.5 10M11 19h2"/>',
    name: { pt: 'App Admin', en: 'Admin App', es: 'App Admin' },
    about: {
      pt: 'O aplicativo do RH e do gestor, no celular ou no computador.',
      en: 'The app for HR and managers, on the phone or on the computer.',
      es: 'La aplicación de RR. HH. y del gestor, en el celular o en la computadora.',
    },
  },
  {
    href: 'app/',
    icon: '<rect x="7" y="2" width="10" height="20" rx="2"/><circle cx="12" cy="10" r="2"/><path d="M9.5 15c.5-1.3 1.4-2 2.5-2s2 .7 2.5 2M11 19h2"/>',
    name: { pt: 'App clockin.it', en: 'clockin.it App', es: 'App clockin.it' },
    about: {
      pt: 'Cada pessoa marca o próprio ponto, no celular ou no computador.',
      en: 'Each person clocks in and out by themselves, on the phone or on the computer.',
      es: 'Cada persona marca su entrada y su salida, en el celular o en la computadora.',
    },
  },
  {
    href: 'kiosk/',
    icon: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="10" r="2.5"/><path d="M8 17c.6-2 2-3 4-3s3.4 1 4 3"/>',
    name: { pt: 'Kiosk', en: 'Kiosk', es: 'Kiosk' },
    about: {
      pt: 'Um aparelho só, onde todos marcam o ponto.',
      en: 'One shared device where everyone clocks in.',
      es: 'Un solo dispositivo donde todos marcan.',
    },
  },
];

function card(app, lang) {
  const item = document.createElement('li');
  const box = document.createElement(app.href ? 'a' : 'div');
  box.className = app.href ? 'card' : 'card card-soon';
  if (app.href) box.href = `${app.href}?lang=${LANG_CODE[lang]}`;
  box.innerHTML = `<svg class="card-icon" viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${app.icon}</svg>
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
