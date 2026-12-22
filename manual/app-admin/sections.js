// The tabs of the Admin App manual, in the order they appear: how to download it and
// sign in, the order to do everything, then one for each button of the app's bar, then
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
    id: 'employees',
    ready: true,
    label: { pt: 'Colaboradores', en: 'Employees', es: 'Colaboradores' },
    icon: '<circle cx="88" cy="108" r="52"/><path d="M155.4,57.9A54.5,54.5,0,0,1,169.5,56a52,52,0,0,1,0,104"/><path d="M16,197.4a88,88,0,0,1,144,0"/><path d="M169.5,160a87.9,87.9,0,0,1,72,37.4"/>',
  },
  {
    id: 'camera',
    ready: true,
    label: { pt: 'Câmera', en: 'Camera', es: 'Cámara' },
    icon: '<path d="M208,208H48a16,16,0,0,1-16-16V80A16,16,0,0,1,48,64H80L96,40h64l16,24h32a16,16,0,0,1,16,16V192A16,16,0,0,1,208,208Z"/><circle cx="128" cy="132" r="36"/>',
  },
  {
    id: 'photo',
    ready: true,
    label: { pt: 'Foto', en: 'Photo', es: 'Foto' },
    icon: '<rect x="32" y="48" width="192" height="160" rx="8"/><path d="M32,168l50.3-50.3a8,8,0,0,1,11.4,0l44.6,44.6a8,8,0,0,0,11.4,0l20.6-20.6a8,8,0,0,1,11.4,0L224,184"/><circle cx="156" cy="100" r="12" fill="currentColor" stroke="none"/>',
  },
  {
    id: 'multiple',
    ready: true,
    label: { pt: 'Múltiplo', en: 'Multiple', es: 'Múltiple' },
    icon: '<rect x="64" y="48" width="160" height="128" rx="8"/><path d="M192,176v24a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V88a8,8,0,0,1,8-8H64"/><path d="M64,140l36-36a8,8,0,0,1,11,0l66,66"/>',
  },
  {
    id: 'kiosk',
    ready: true,
    label: { pt: 'Kiosk', en: 'Kiosk', es: 'Kiosk' },
    icon: '<rect x="48" y="32" width="160" height="192" rx="16"/><line x1="112" y1="192" x2="144" y2="192"/>',
  },
  {
    id: 'punching',
    ready: true,
    label: { pt: 'Ponto', en: 'Punches', es: 'Marcajes' },
    icon: '<circle cx="128" cy="128" r="96"/><polyline points="128 72 128 128 184 128"/>',
  },
  {
    id: 'menu',
    ready: true,
    label: { pt: 'Menu e configurações', en: 'Menu and settings', es: 'Menú y configuración' },
    icon: '<line x1="40" y1="128" x2="216" y2="128"/><line x1="40" y1="64" x2="216" y2="64"/><line x1="40" y1="192" x2="216" y2="192"/>',
  },
];
