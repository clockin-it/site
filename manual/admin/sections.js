// The tabs of the admin manual, in the order they appear. Labels are the ones the
// admin itself shows in each language, and icons are the admin's own.
//
// To publish a tab: write content/<pt|en|es>/<id>.md and set `ready` to true.
export const SECTIONS = [
  {
    id: 'user-menu',
    ready: true,
    label: { pt: 'Menu do usuário', en: 'User menu', es: 'Menú del usuario' },
    icon: '<circle cx="128" cy="128" r="96"/><circle cx="128" cy="120" r="40"/><path d="M63.8,199.4a72,72,0,0,1,128.4,0"/>',
  },
  {
    id: 'holding',
    ready: false,
    label: { pt: 'Grupo Empresarial', en: 'Holding', es: 'Grupo Empresarial' },
    icon: '<circle cx="128" cy="140" r="40"/><path d="M196,116a59.8,59.8,0,0,1,48,24"/><path d="M12,140a59.8,59.8,0,0,1,48-24"/><path d="M70.4,216a64.1,64.1,0,0,1,115.2,0"/><path d="M60,116A32,32,0,1,1,91.4,78"/><path d="M164.6,78A32,32,0,1,1,196,116"/>',
  },
  {
    id: 'brand',
    ready: false,
    label: { pt: 'Marca', en: 'Brand', es: 'Marca' },
    icon: '<path d="M122.7,25.9,42,42,25.9,122.7a8,8,0,0,0,2.2,7.2L132.5,234.3a7.9,7.9,0,0,0,11.3,0l90.5-90.5a7.9,7.9,0,0,0,0-11.3L129.9,28.1A8,8,0,0,0,122.7,25.9Z"/><circle cx="84" cy="84" r="12" fill="currentColor" stroke="none"/>',
  },
  {
    id: 'company',
    ready: false,
    label: { pt: 'Empresa', en: 'Company', es: 'Compañía' },
    icon: '<line x1="16" y1="216" x2="240" y2="216"/><path d="M144,216V40a8,8,0,0,0-8-8H40a8,8,0,0,0-8,8V216"/><path d="M224,216V104a8,8,0,0,0-8-8H144"/><line x1="64" y1="72" x2="96" y2="72"/><line x1="80" y1="136" x2="112" y2="136"/><line x1="64" y1="176" x2="96" y2="176"/><line x1="176" y1="176" x2="192" y2="176"/><line x1="176" y1="136" x2="192" y2="136"/>',
  },
  {
    id: 'organizational-unit',
    ready: false,
    label: { pt: 'Unid. Organizacional', en: 'Organizational Unit', es: 'Unidad Organizacional' },
    icon: '<rect x="24" y="100" width="56" height="56" rx="8"/><rect x="160" y="40" width="64" height="64" rx="8"/><rect x="160" y="152" width="64" height="64" rx="8"/><line x1="80" y1="128" x2="120" y2="128"/><path d="M160,184H144a23.9,23.9,0,0,1-24-24V96a23.9,23.9,0,0,1,24-24h16"/>',
  },
  {
    id: 'department',
    ready: false,
    label: { pt: 'Departamento', en: 'Department', es: 'Departamento' },
    icon: '<rect x="32" y="72" width="192" height="144" rx="8"/><path d="M168,72V56a16,16,0,0,0-16-16H104A16,16,0,0,0,88,56V72"/><path d="M224,126.3A191.3,191.3,0,0,1,128,152a190.3,190.3,0,0,1-96-25.7"/><line x1="116" y1="120" x2="140" y2="120"/>',
  },
  {
    id: 'employees-group',
    ready: false,
    label: { pt: 'Grupo de Colaboradores', en: 'Employees Group', es: 'Grupo de Colaboradores' },
    icon: '<circle cx="80" cy="168" r="32"/><path d="M32,224a60,60,0,0,1,96,0"/><circle cx="80" cy="64" r="32"/><path d="M32,120a60,60,0,0,1,96,0"/><circle cx="176" cy="168" r="32"/><path d="M128,224a60,60,0,0,1,96,0"/><circle cx="176" cy="64" r="32"/><path d="M128,120a60,60,0,0,1,96,0"/>',
  },
  {
    id: 'employee',
    ready: false,
    label: { pt: 'Colaborador', en: 'Employee', es: 'Colaborador' },
    icon: '<circle cx="128" cy="136" r="32"/><path d="M80,192a60,60,0,0,1,96,0"/><rect x="32" y="48" width="192" height="160" rx="8" transform="translate(256) rotate(90)"/><line x1="96" y1="64" x2="160" y2="64"/>',
  },
  {
    id: 'schedule',
    ready: false,
    label: { pt: 'Escala', en: 'Schedule', es: 'Escala' },
    icon: '<rect x="40" y="40" width="176" height="176" rx="8"/><line x1="176" y1="24" x2="176" y2="56"/><line x1="80" y1="24" x2="80" y2="56"/><line x1="40" y1="88" x2="216" y2="88"/><polyline points="164 128 117.3 172 92 148"/>',
  },
  {
    id: 'punching',
    ready: false,
    label: { pt: 'Marcação de ponto', en: 'Time punches', es: 'Marcajes' },
    icon: '<circle cx="128" cy="128" r="96" strokeMiterlimit="10"/><polyline points="128 72 128 128 184 128"/>',
  },
  {
    id: 'punching-integration',
    ready: false,
    label: { pt: 'Integração do ponto', en: 'Punching integration', es: 'Integración del marcaje' },
    icon: '<path d="M96,208H72A56,56,0,0,1,72,96a57.5,57.5,0,0,1,13.9,1.7"/><path d="M80,128a80,80,0,1,1,144,48"/><polyline points="118.1 161.9 152 128 185.9 161.9"/><line x1="152" y1="208" x2="152" y2="128"/>',
  },
  {
    id: 'punching-report',
    ready: false,
    label: { pt: 'Relatório de Ponto', en: 'Punching Report', es: 'Informe de Marcación' },
    icon: '<line x1="96" y1="152" x2="160" y2="152"/><line x1="96" y1="120" x2="160" y2="120"/><path d="M160,40h40a8,8,0,0,1,8,8V216a8,8,0,0,1-8,8H56a8,8,0,0,1-8-8V48a8,8,0,0,1,8-8H96"/><path d="M88,72V64a40,40,0,0,1,80,0v8Z"/>',
  },
  {
    id: 'punching-fraud',
    ready: false,
    label: { pt: 'Fraude de Ponto', en: 'Punching Fraud', es: 'Fraude de Marcación' },
    icon: '<g transform="scale(10.6667)" stroke="none"><path d="M7 9H2V7h5zm0 3H2v2h5zm13.59 7-3.83-3.83c-.8.52-1.74.83-2.76.83-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5c0 1.02-.31 1.96-.83 2.75L22 17.59zM17 11c0-1.65-1.35-3-3-3s-3 1.35-3 3 1.35 3 3 3 3-1.35 3-3M2 19h10v-2H2z" fill="currentColor"/></g>',
  },
  {
    id: 'kiosk',
    ready: false,
    label: { pt: 'Kiosk', en: 'Kiosk', es: 'Kiosk' },
    icon: '<rect x="48" y="48" width="64" height="64"/><rect x="144" y="48" width="64" height="64"/><rect x="48" y="144" width="64" height="64"/><rect x="144" y="144" width="64" height="64"/>',
  },
  {
    id: 'notifications',
    ready: false,
    label: { pt: 'Notificações', en: 'Notifications', es: 'Notificaciones' },
    icon: '<path d="M56.2,104a71.9,71.9,0,0,1,72.3-72c39.6.3,71.3,33.2,71.3,72.9V112c0,35.8,7.5,56.6,14.1,68a8,8,0,0,1-6.9,12H49a8,8,0,0,1-6.9-12c6.6-11.4,14.1-32.2,14.1-68Z"/><path d="M96,192v8a32,32,0,0,0,64,0v-8"/>',
  },
  {
    id: 'geofence',
    ready: false,
    label: { pt: 'Cerca Virtual', en: 'Virtual Fence', es: 'Valla Virtual' },
    icon: '<line x1="56" y1="232" x2="200" y2="232"/><circle cx="128" cy="104" r="32"/><path d="M208,104c0,72-80,128-80,128S48,176,48,104a80,80,0,0,1,160,0Z"/>',
  },
];
