// One manual (the Web Admin, the Admin App…): the tabs on the right choose which
// markdown file is shown. Each manual has its own folder, with the page, the
// `sections.js`, the texts and the images, and all of them use this file.
// Address: /manual/<app>/?lang=<pt|en|es>#<section id>
import { marked } from '../legal/vendor/marked.esm.js';
import DOMPurify from '../legal/vendor/purify.es.js';
import { currentHolding } from '../legal/holding.js';
import { buildQuery, isMarkdownResponse } from '../legal/resolver.js';
import { APPS, appIcon } from './apps.js';
import { integrationOf, markdownFor } from './integrations.js';
import { LANG_CODE, applyTexts, currentLang, saveLang, setupLanguageMenu, showLanguage } from './shared.js';

const TEXTS = {
  pt: {
    choose: 'Escolha a tela',
    here: 'Você está no manual',
    back: 'Trocar',
    backMore: 'de aplicativo',
    soon: 'Em breve',
    soonText: 'Ainda estamos escrevendo esta parte do manual. Volte em breve!',
    error: 'Não conseguimos abrir esta página. Espere um pouco e tente de novo.',
    retry: 'Tentar de novo',
  },
  en: {
    choose: 'Choose a screen',
    here: 'You are in the manual',
    back: 'Switch',
    backMore: 'app',
    soon: 'Coming soon',
    soonText: 'We are still writing this part of the manual. Come back soon!',
    error: 'We could not open this page. Wait a moment and try again.',
    retry: 'Try again',
  },
  es: {
    choose: 'Elija la pantalla',
    here: 'Usted está en el manual',
    back: 'Cambiar',
    backMore: 'de aplicación',
    soon: 'Próximamente',
    soonText: 'Todavía estamos escribiendo esta parte del manual. ¡Vuelva pronto!',
    error: 'No pudimos abrir esta página. Espere un momento e inténtelo de nuevo.',
    retry: 'Intentar de nuevo',
  },
};

/**
 * Starts the manual of one app.
 * @param app its `id` in `apps.js`, for the name and the icon on top
 * @param sections the tabs, in order (the `SECTIONS` of its `sections.js`)
 * @param title the name of the manual in each language, for the browser tab
 * @param base the address of its folder (`import.meta.url` of its own script)
 */
export function startManual({ app: appId, sections: SECTIONS, title, base }) {
  const app = APPS.find(({ id }) => id === appId);
  const BASE = new URL('./', base);
  const $ = (selector) => document.querySelector(selector);
  const doc = $('#doc');
  const toggle = $('#side-toggle');
  const holding = currentHolding();
  const integration = integrationOf(holding);
  let lang = currentLang();
  let sequence = 0;

  const openSection = () => SECTIONS.find((section) => `#${section.id}` === window.location.hash) ?? SECTIONS[0];

  function element(tag, props) {
    return Object.assign(document.createElement(tag), props);
  }

  function setTabsOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
  }

  const tabIcon = ({ icon }) => `<svg viewBox="0 0 256 256" width="22" height="22" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon}</svg>`;

  function drawTabs(current) {
    $('#tabs-list').replaceChildren(...SECTIONS.map((section) => {
      const link = element('a', { className: 'tab', href: `#${section.id}` });
      if (section === current) link.setAttribute('aria-current', 'page');
      link.innerHTML = `${tabIcon(section)}<span class="tab-name"></span>`;
      link.querySelector('.tab-name').textContent = section.label[lang];
      if (!section.ready) link.append(element('span', { className: 'tab-soon', textContent: TEXTS[lang].soon }));
      link.addEventListener('click', () => setTabsOpen(false));
      const item = document.createElement('li');
      item.append(link);
      return item;
    }));
  }

  async function readMarkdown(section) {
    const url = new URL(`content/${lang}/${section.id}.md`, BASE);
    const response = await fetch(url, { cache: 'no-cache' });
    const body = await response.text();
    // The host may answer a missing file with an HTML page and status 200.
    if (!isMarkdownResponse(response, body)) throw new Error(`Not a markdown file: ${url}`);
    return markdownFor(body, integration);
  }

  // Markdown → page: images come from images/<lang>/, and each "##" part becomes
  // a block with its picture beside the text.
  function renderMarkdown(markdown) {
    const source = document.createElement('div');
    source.innerHTML = DOMPurify.sanitize(marked.parse(markdown, { gfm: true }));
    for (const image of source.querySelectorAll('img')) {
      image.src = new URL(`images/${lang}/${image.getAttribute('src')}`, BASE).href;
      const paragraph = image.closest('p');
      if (image.closest('a')) {
        // A picture with a link is a button (the app stores), and stays in the text.
        paragraph.classList.add('stores');
        continue;
      }
      const figure = element('figure', { className: 'shot' });
      if (image.src.endsWith('-wide.png')) {
        // Too small to read on a phone: a tap opens it full size.
        const link = element('a', { href: image.src, target: '_blank', rel: 'noopener' });
        link.append(image);
        figure.append(link);
      } else figure.append(image);
      if (image.title) figure.append(element('figcaption', { textContent: image.title }));
      image.removeAttribute('title');
      if (paragraph) paragraph.replaceWith(figure);
    }
    // The apps open in another tab, so the person keeps the steps at hand.
    for (const link of source.querySelectorAll('a[href^="https://"]')) Object.assign(link, { target: '_blank', rel: 'noopener' });
    // Each box of a path (`.flow`) gets the drawing of the tab, or of the app, that it opens.
    for (const link of source.querySelectorAll('.flow a')) {
      const href = link.getAttribute('href');
      const tab = SECTIONS.find(({ id }) => href === `#${id}`);
      const other = APPS.find((one) => href.startsWith(`../${one.href}`));
      if (tab || other) link.insertAdjacentHTML('afterbegin', tab ? tabIcon(tab) : appIcon(other, 22, ''));
    }
    for (const table of source.querySelectorAll('table')) {
      const wrapper = element('div', { className: 'table' });
      table.replaceWith(wrapper);
      wrapper.append(table);
    }

    const blocks = [element('section', { className: 'block block-intro' })];
    for (const node of [...source.childNodes]) {
      if (node.nodeName === 'H2') blocks.push(element('section', { className: 'block' }));
      blocks.at(-1).append(node);
    }
    for (const block of blocks) {
      const figures = [...block.querySelectorAll(':scope > .shot')];
      if (!figures.length) continue;
      // A picture of a whole screen (…-wide.png) needs the full width.
      const wide = figures.some((figure) => figure.querySelector('img').src.endsWith('-wide.png'));
      const text = element('div', { className: 'block-text' });
      text.append(...[...block.childNodes].filter((node) => !figures.includes(node)));
      const shots = element('div', { className: 'block-shots' });
      shots.append(...figures);
      block.classList.add(wide ? 'block-wide' : figures.length > 1 ? 'block-with-shots' : 'block-with-shot');
      block.replaceChildren(text, shots);
    }
    return blocks;
  }

  function soonPage(section) {
    return [
      element('h1', { textContent: section.label[lang] }),
      element('p', { className: 'doc-soon', textContent: TEXTS[lang].soonText }),
    ];
  }

  function errorPage(error) {
    console.error('[manual]', error);
    const retry = element('button', { type: 'button', className: 'retry', textContent: TEXTS[lang].retry });
    retry.addEventListener('click', show);
    return [element('p', { className: 'doc-soon', textContent: TEXTS[lang].error }), retry];
  }

  async function show() {
    const turn = ++sequence;
    const section = openSection();
    applyTexts(TEXTS[lang], lang);
    document.title = `${section.label[lang]} · ${title[lang]}`;
    $('#where-name').textContent = app.name[lang];
    $('#back').href = `../${buildQuery({ holding, lang: LANG_CODE[lang] })}`;
    drawTabs(section);
    showLanguage(lang);

    doc.setAttribute('aria-busy', 'true');
    let content;
    try {
      content = section.ready ? renderMarkdown(await readMarkdown(section)) : soonPage(section);
    } catch (error) {
      content = errorPage(error);
    }
    // Another tab or language was chosen while this one was loading.
    if (turn !== sequence) return;
    doc.replaceChildren(...content);
    doc.removeAttribute('aria-busy');
  }

  setupLanguageMenu((next) => {
    lang = next;
    saveLang(next);
    show();
  });
  toggle.addEventListener('click', () => setTabsOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  // A tab click fires `hashchange`. "Back" to an address with another language only
  // fires `popstate`, and keeps the language the person chose since then.
  function onAddressChange() {
    saveLang(lang);
    window.scrollTo(0, 0);
    show();
  }
  window.addEventListener('hashchange', onAddressChange);
  window.addEventListener('popstate', onAddressChange);
  $('#where-icon').innerHTML = appIcon(app, 28, '');
  $('#year').textContent = String(new Date().getFullYear());
  show();
}
