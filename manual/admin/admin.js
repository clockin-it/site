import { startManual } from '../manual.js';
import { SECTIONS } from './sections.js';

startManual({
  app: 'admin',
  sections: SECTIONS,
  title: { pt: 'Manual do Admin Web', en: 'Web Admin manual', es: 'Manual del Admin Web' },
  base: import.meta.url,
});
