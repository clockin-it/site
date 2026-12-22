// The tabs of the Kiosk manual, in the order they appear: downloading the app, connecting the device,
// clocking in (the one for everyone), the waiting screen, then what only the person
// who looks after the device uses: the code, the sync and the settings.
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
    id: 'pairing',
    ready: true,
    label: { pt: 'Ligar o aparelho', en: 'Connecting the device', es: 'Conectar el dispositivo' },
    icon: '<path d="M144,96l24-24a33.9,33.9,0,0,1,48,48l-40,40a33.9,33.9,0,0,1-48,0"/><path d="M112,160,88,184a33.9,33.9,0,0,1-48-48L80,96a33.9,33.9,0,0,1,48,0"/>',
  },
  {
    id: 'punching',
    ready: true,
    label: { pt: 'Marcar o ponto', en: 'Clocking in and out', es: 'Marcar entrada y salida' },
    icon: '<circle cx="128" cy="128" r="96"/><polyline points="128 72 128 128 184 128"/>',
  },
  {
    id: 'screen',
    ready: true,
    label: { pt: 'Tela de espera', en: 'Waiting screen', es: 'Pantalla de espera' },
    icon: '<path d="M216,112V56a16,16,0,0,0-16-16H56A16,16,0,0,0,40,56v56"/><path d="M40,144v24a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V144"/><line x1="96" y1="216" x2="160" y2="216"/><circle cx="128" cy="112" r="20"/>',
  },
  {
    id: 'admin',
    ready: true,
    label: { pt: 'Código de administrador', en: 'Administrator code', es: 'Código de administrador' },
    icon: '<rect x="40" y="88" width="176" height="128" rx="8"/><path d="M88,88V56a40,40,0,0,1,80,0V88"/><circle cx="128" cy="152" r="12" fill="currentColor" stroke="none"/>',
  },
  {
    id: 'sync',
    ready: true,
    label: { pt: 'Sincronizar', en: 'Sync', es: 'Sincronizar' },
    icon: '<polyline points="176 100 224 100 224 52"/><path d="M65.8,65.8a88,88,0,0,1,124.4,0L224,100"/><polyline points="80 156 32 156 32 204"/><path d="M190.2,190.2a88,88,0,0,1-124.4,0L32,156"/>',
  },
  {
    id: 'settings',
    ready: true,
    label: { pt: 'Menu e configurações', en: 'Menu and settings', es: 'Menú y configuración' },
    icon: '<line x1="40" y1="128" x2="216" y2="128"/><line x1="40" y1="64" x2="216" y2="64"/><line x1="40" y1="192" x2="216" y2="192"/>',
  },
];
