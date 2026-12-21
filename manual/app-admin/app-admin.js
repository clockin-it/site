import { startManual } from '../manual.js';
import { SECTIONS } from './sections.js';

startManual({
  app: 'app-admin',
  sections: SECTIONS,
  title: { pt: 'Manual do App Admin', en: 'Admin App manual', es: 'Manual del App Admin' },
  base: import.meta.url,
});
