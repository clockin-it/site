import { startManual } from '../manual.js';
import { SECTIONS } from './sections.js';

startManual({
  app: 'app',
  sections: SECTIONS,
  title: { pt: 'Manual do App clockin.it', en: 'clockin.it App manual', es: 'Manual del App clockin.it' },
  base: import.meta.url,
});
