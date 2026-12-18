// Language menu of the legal pages and of the user manual: flag + code.
// The page needs the #legal-language markup and language-menu.css.
// Flags are SVG, not emoji: Windows shows flag emoji as letters ("BR").
const FLAGS = {
  br: '<rect width="28" height="20" fill="#009c3b"/><path d="M14 2.6 25.4 10 14 17.4 2.6 10Z" fill="#ffdf00"/><circle cx="14" cy="10" r="4.4" fill="#002776"/><path d="M9.8 9.2a9 9 0 0 1 8.4 1.9" fill="none" stroke="#fff" stroke-width=".8"/>',
  us: '<rect width="28" height="20" fill="#fff"/><path d="M0 0h28v1.54H0zm0 3.08h28v1.54H0zm0 3.08h28v1.54H0zm0 3.07h28v1.54H0zm0 3.08h28v1.54H0zm0 3.08h28v1.54H0zm0 3.07h28V20H0z" fill="#b22234"/><rect width="12" height="10.77" fill="#3c3b6e"/><g fill="#fff"><circle cx="2" cy="2" r=".6"/><circle cx="6" cy="2" r=".6"/><circle cx="10" cy="2" r=".6"/><circle cx="4" cy="4.4" r=".6"/><circle cx="8" cy="4.4" r=".6"/><circle cx="2" cy="6.8" r=".6"/><circle cx="6" cy="6.8" r=".6"/><circle cx="10" cy="6.8" r=".6"/><circle cx="4" cy="9.2" r=".6"/><circle cx="8" cy="9.2" r=".6"/></g>',
  es: '<rect width="28" height="20" fill="#aa151b"/><rect y="5" width="28" height="10" fill="#f1bf00"/>',
};

export const LANGUAGE_OPTIONS = [
  { code: 'pt-BR', short: 'PT', name: 'Português', flag: 'br' },
  { code: 'en', short: 'EN', name: 'English', flag: 'us' },
  { code: 'es', short: 'ES', name: 'Español', flag: 'es' },
];

function flagSvg(flag) {
  return `<svg class="legal-flag" viewBox="0 0 28 20" width="21" height="15" aria-hidden="true">${FLAGS[flag]}</svg>`;
}

// Language menu: a button that opens a list of flags + codes (same look as the main site).
export const languageMenu = {
  root: null,
  button: null,
  list: null,
  current: null,
  onChoose: null,

  /** `onChoose` receives the code of the language the person picked. */
  setup(onChoose) {
    this.onChoose = onChoose;
    this.root = document.querySelector('#legal-language');
    this.button = document.querySelector('#legal-language-button');
    this.list = document.querySelector('#legal-language-list');
    for (const option of LANGUAGE_OPTIONS) {
      const item = document.createElement('li');
      item.id = `legal-language-${option.code}`;
      item.setAttribute('role', 'option');
      item.dataset.code = option.code;
      item.lang = option.code;
      item.title = option.name;
      item.innerHTML = `${flagSvg(option.flag)}<span>${option.short}</span>`;
      item.addEventListener('click', () => this.choose(option.code));
      this.list.append(item);
    }
    this.button.addEventListener('click', () => (this.isOpen() ? this.close() : this.open()));
    this.button.addEventListener('keydown', (event) => {
      if (['ArrowDown', 'ArrowUp'].includes(event.key)) {
        event.preventDefault();
        this.open();
      }
    });
    this.list.addEventListener('keydown', (event) => this.onListKey(event));
    document.addEventListener('click', (event) => {
      if (!this.root.contains(event.target)) this.close(false);
    });
  },

  isOpen() {
    return !this.list.hidden;
  },

  open() {
    this.list.hidden = false;
    this.button.setAttribute('aria-expanded', 'true');
    this.focusItem(this.items().findIndex((item) => item.dataset.code === this.current));
  },

  close(returnFocus = true) {
    if (!this.isOpen()) return;
    this.list.hidden = true;
    this.button.setAttribute('aria-expanded', 'false');
    if (returnFocus) this.button.focus();
  },

  items() {
    return [...this.list.children];
  },

  focusItem(index) {
    const items = this.items();
    const item = items[(index + items.length) % items.length] ?? items[0];
    items.forEach((i) => i.classList.toggle('is-active', i === item));
    this.list.setAttribute('aria-activedescendant', item.id);
    this.list.focus();
  },

  onListKey(event) {
    const items = this.items();
    const index = items.findIndex((item) => item.classList.contains('is-active'));
    const keys = {
      ArrowDown: () => this.focusItem(index + 1),
      ArrowUp: () => this.focusItem(index - 1),
      Home: () => this.focusItem(0),
      End: () => this.focusItem(items.length - 1),
      Enter: () => this.choose(items[index].dataset.code),
      ' ': () => this.choose(items[index].dataset.code),
      Escape: () => this.close(),
      Tab: () => this.close(false),
    };
    if (!keys[event.key]) return;
    if (event.key !== 'Tab') event.preventDefault();
    keys[event.key]();
  },

  choose(code) {
    this.close();
    if (code === this.current) return;
    this.onChoose(code);
  },

  show(code, label) {
    const option = LANGUAGE_OPTIONS.find((o) => o.code === code);
    if (!option) return;
    this.current = code;
    this.button.innerHTML = `${flagSvg(option.flag)}<span>${option.short}</span><svg class="legal-chevron" viewBox="0 0 10 6" width="10" height="6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    this.button.setAttribute('aria-label', `${label}: ${option.name}`);
    this.button.title = label;
    this.list.setAttribute('aria-label', label);
    for (const item of this.items()) item.setAttribute('aria-selected', String(item.dataset.code === code));
  },
};
