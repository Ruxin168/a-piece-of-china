const chapters = document.querySelectorAll('.chapter');
const navigation = document.querySelectorAll('nav a');
const languageButtons = document.querySelectorAll('[data-lang]');
const printButtons = document.querySelectorAll('[data-print]');
const description = document.getElementById('print-description');
const preferenceKey = 'apieceofchina.language';
const languages = ['zh', 'en', 'fr'];
let language = 'zh';

// Keep the original text so switching back to Chinese restores the edited HTML.
const fields = [];
for (const name of ['i18n', 'alt', 'aria-label', 'content']) {
  for (const element of document.querySelectorAll('[data-' + name + ']')) {
    const key = element.getAttribute('data-' + name);
    translations[key].zh = name === 'i18n' ? element.textContent : element.getAttribute(name);
    fields.push({ element, name, key });
  }
}

function initialLanguage() {
  const requested = new URL(location.href).searchParams.get('lang');
  if (languages.includes(requested)) return requested;
  try {
    const saved = localStorage.getItem(preferenceKey);
    if (languages.includes(saved)) return saved;
  } catch {
    // Offline previews and some private browsers disable storage.
  }
  return 'zh';
}

function updateTitle() {
  document.title = document.querySelector('nav [aria-current]').textContent + ' · A Piece of China';
}

function updatePrint() {
  const selected = document.querySelector('[data-print][aria-pressed="true"]');
  const key = selected.dataset.print === 'white' ? 'whiteExplanation' : 'redExplanation';
  description.textContent = translations[key][language];
}

function setLanguage(code) {
  language = code;
  document.documentElement.lang = code === 'zh' ? 'zh-Hans' : code;
  for (const { element, name, key } of fields) {
    const value = translations[key][code];
    if (name === 'i18n') element.textContent = value;
    else element.setAttribute(name, value);
  }
  for (const button of languageButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.lang === code));
  }
  const unesco = document.querySelector('[data-i18n="unesco"]');
  unesco.href = code === 'fr'
    ? 'https://ich.unesco.org/fr/RL/l-art-de-la-gravure-de-sceaux-chinois-00217'
    : 'https://ich.unesco.org/en/RL/art-of-chinese-seal-engraving-00217';
  updatePrint();
  updateTitle();
}

for (const button of languageButtons) {
  button.addEventListener('click', () => {
    setLanguage(button.dataset.lang);
    try {
      localStorage.setItem(preferenceKey, language);
    } catch {
      // The selected language still works for the current page.
    }
    if (location.protocol === 'https:' || location.protocol === 'http:') {
      const url = new URL(location.href);
      url.searchParams.set('lang', language);
      history.replaceState(null, '', url);
    }
  });
}

function showChapter() {
  const target = document.getElementById(location.hash.slice(1));
  const chapter = target?.closest('.chapter') || chapters[0];
  for (const section of chapters) {
    section.hidden = section !== chapter;
  }
  for (const link of navigation) {
    if (link.hash === '#' + chapter.id) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  updateTitle();
  if (target && target !== chapter && chapter.contains(target)) {
    target.scrollIntoView();
  } else {
    window.scrollTo(0, 0);
  }
}

window.addEventListener('hashchange', showChapter);
window.addEventListener('popstate', () => setLanguage(initialLanguage()));
setLanguage(initialLanguage());
showChapter();

for (const button of printButtons) {
  button.addEventListener('click', () => {
    for (const option of printButtons) {
      option.setAttribute('aria-pressed', String(option === button));
    }
    updatePrint();
  });
}

const glossary = document.getElementById('glossary');
document.getElementById('open-glossary').addEventListener('click', () => {
  glossary.showModal();
  glossary.scrollTop = 0;
});
