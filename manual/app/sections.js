// The tabs of the clockin.it App manual, in the order they appear: how to download
// it and sign in, the order to do everything, the first screen, how to punch, then one for each button of the app's bar, then
// the menu. Labels are the ones the app itself shows in each language.
//
// To publish a tab: write content/<pt|en|es>/<id>.md and set `ready` to true.
export const SECTIONS = [
  {
    id: 'download',
    ready: true,
    label: { pt: 'Baixar o aplicativo', en: 'Download the app', es: 'Descargar la aplicación' },
    icon: '<line x1="128" y1="144" x2="128" y2="32"/><polyline points="216 144 216 208 40 208 40 144"/><polyline points="168 104 128 144 88 104"/>',
  },
  {
    id: 'sign-in',
    ready: true,
    label: { pt: 'Entrar no aplicativo', en: 'Signing in', es: 'Entrar a la aplicación' },
    icon: '<polyline points="94 170 136 128 94 86"/><line x1="24" y1="128" x2="136" y2="128"/><path d="M136,40h56a8,8,0,0,1,8,8V208a8,8,0,0,1-8,8H136"/>',
  },
  {
    id: 'where-to-start',
    ready: true,
    label: { pt: 'Por onde começar', en: 'Where to start', es: 'Por dónde empezar' },
    icon: '<circle cx="56" cy="56" r="24"/><circle cx="200" cy="200" r="24"/><path d="M80,56h96a36,36,0,0,1,0,72H80a36,36,0,0,0,0,72h96"/>',
  },
  {
    id: 'home',
    ready: true,
    label: { pt: 'Home', en: 'Home', es: 'Inicio' },
    icon: '<path d="M40,216V115.5a8,8,0,0,1,2.6-5.9l80-75.5a8,8,0,0,1,10.8,0l80,75.5a8,8,0,0,1,2.6,5.9V216a8,8,0,0,1-8,8H48A8,8,0,0,1,40,216Z"/><path d="M104,224V160h48v64"/>',
  },
  {
    id: 'punching',
    ready: true,
    label: { pt: 'Marcar o ponto', en: 'Clocking in and out', es: 'Marcar entrada y salida' },
    icon: '<circle cx="128" cy="128" r="96"/><polyline points="128 72 128 128 184 128"/>',
  },
  {
    id: 'timesheet',
    ready: true,
    label: { pt: 'Registros', en: 'Timesheet', es: 'Registros' },
    icon: '<rect x="40" y="40" width="176" height="176" rx="8"/><line x1="112" y1="88" x2="176" y2="88"/><line x1="112" y1="128" x2="176" y2="128"/><line x1="112" y1="168" x2="176" y2="168"/><line x1="76" y1="88" x2="80" y2="88"/><line x1="76" y1="128" x2="80" y2="128"/><line x1="76" y1="168" x2="80" y2="168"/>',
  },
  {
    id: 'schedule',
    ready: true,
    label: { pt: 'Escala', en: 'Schedule', es: 'Horario' },
    icon: '<rect x="40" y="40" width="176" height="176" rx="8"/><line x1="176" y1="24" x2="176" y2="56"/><line x1="80" y1="24" x2="80" y2="56"/><line x1="40" y1="88" x2="216" y2="88"/><line x1="88" y1="132" x2="168" y2="132"/><line x1="88" y1="172" x2="168" y2="172"/>',
  },
  {
    id: 'vacation',
    ready: true,
    label: { pt: 'Férias', en: 'Vacation', es: 'Vacaciones' },
    icon: '<path d="M24,136a104,104,0,0,1,208,0Z"/><line x1="128" y1="136" x2="128" y2="224"/><path d="M88,136c0-60,24-96,40-104c16,8,40,44,40,104"/>',
  },
  {
    id: 'notifications',
    ready: true,
    label: { pt: 'Notificações', en: 'Notifications', es: 'Notificaciones' },
    icon: '<path d="M96,192a32,32,0,0,0,64,0"/><path d="M56,104a72,72,0,0,1,144,0c0,35.8,8.3,64.6,14.9,76A8,8,0,0,1,208,192H48a8,8,0,0,1-6.9-12C47.7,168.6,56,139.8,56,104Z"/>',
  },
  {
    id: 'menu',
    ready: true,
    label: { pt: 'Menu e configurações', en: 'Menu and settings', es: 'Menú y configuración' },
    icon: '<line x1="40" y1="128" x2="216" y2="128"/><line x1="40" y1="64" x2="216" y2="64"/><line x1="40" y1="192" x2="216" y2="192"/>',
  },
];
