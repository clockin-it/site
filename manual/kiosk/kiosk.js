import { startManual } from '../manual.js';
import { SECTIONS } from './sections.js';

startManual({
  app: 'kiosk',
  sections: SECTIONS,
  title: { pt: 'Manual do Kiosk', en: 'Kiosk manual', es: 'Manual del Kiosk' },
  base: import.meta.url,
});
