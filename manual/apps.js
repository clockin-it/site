// The apps that have a manual: the cards of the first page, and the name and the icon on top of each manual.
// An app without `href` shows as "coming soon".
export const APPS = [
  {
    id: 'admin',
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
    id: 'app-admin',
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
    id: 'app',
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
    id: 'kiosk',
    href: 'kiosk/',
    icon: '<rect x="2" y="3" width="20" height="18" rx="2"/><circle cx="12" cy="9" r="2"/><path d="M8.8 16.5c.4-2.2 1.6-3.3 3.2-3.3s2.8 1.1 3.2 3.3"/><circle cx="6.5" cy="10" r="1.3"/><path d="M4.6 16.5c.1-1.9.8-3 1.9-3"/><circle cx="17.5" cy="10" r="1.3"/><path d="M19.4 16.5c-.1-1.9-.8-3-1.9-3"/>',
    name: { pt: 'Kiosk', en: 'Kiosk', es: 'Kiosk' },
    about: {
      pt: 'Um aparelho só, onde todos marcam o ponto.',
      en: 'One shared device where everyone clocks in.',
      es: 'Un solo dispositivo donde todos marcan.',
    },
  },
];

/** The drawing of an app, `size` pixels wide. */
export function appIcon(app, size, className) {
  return `<svg class="${className}" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${app.icon}</svg>`;
}
