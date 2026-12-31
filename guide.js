'use strict';

const $ = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const chapters = all('main article');
const preference = 'apieceofchina.language';
const valid = lang => ['en', 'fr', 'zh'].includes(lang);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let lang;
let active;
let group = [];
let position = 0;
const viewer = $('#viewer');
const tr = key => translations[key][lang];

function initialLanguage() {
  const request = new URL(location.href).searchParams.get('lang');
  if (valid(request)) return request;
  try {
    const saved = localStorage.getItem(preference);
    if (valid(saved)) return saved;
  } catch { /* Local previews may block storage. */ }
  return 'en';
}

function updateTitle() {
  document.title = (active === 'overview' && lang === 'en' ? 'Chinese Seal Carving' : tr(active)) + ' · A Piece of China';
}

function setLanguage(code) {
  lang = code;
  document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang;
  all('[data-lang]').forEach(button => button.setAttribute('aria-pressed', button.dataset.lang === lang));
  all('[data-text]').forEach(el => { el.textContent = tr(el.dataset.text); });
  all('[data-alt]').forEach(el => { el.alt = tr(el.dataset.alt); });
  all('[data-label]').forEach(el => el.setAttribute('aria-label', tr(el.dataset.label)));
  $('meta[name=description]').content = tr('meta');
  if (active) {
    updateTitle();
    updateMotion();
  }
}

all('[data-lang]').forEach(button => button.onclick = () => {
  setLanguage(button.dataset.lang);
  try { localStorage.setItem(preference, lang); } catch { /* Optional preference */ }
  const url = new URL(location.href);
  if (url.searchParams.has('lang')) {
    url.searchParams.set('lang', lang);
    try { history.replaceState(null, '', url); } catch { /* file URLs */ }
  }
});

function updateMotion() {
  all('.motion').forEach(box => {
    const img = box.querySelector('img');
    const running = active === 'technique' && box.dataset.play === 'true';
    const suffix = lang === 'zh' ? '' : '-' + lang;
    const url = 'motion/' + img.dataset.gif + suffix + (running ? '.gif' : '.webp');
    if (running || active === 'technique' || img.hasAttribute('src')) {
      if (img.getAttribute('src') !== url) img.src = url;
    }
    const play = box.querySelector('.play');
    play.textContent = (running ? '■  ' : '▶  ') + tr(running ? 'pause' : 'play');
    play.setAttribute('aria-label', play.textContent + ' · ' + img.alt);
  });
}
function motionPreference() {
  all('.motion').forEach(box => { box.dataset.play = String(!reduced.matches); });
  updateMotion();
}
all('.motion').forEach(box => {
  box.querySelector('.play').onclick = () => {
    box.dataset.play = String(box.dataset.play !== 'true');
    updateMotion();
  };
});
reduced.addEventListener?.('change', motionPreference);

function route() {
  const hash = location.hash.slice(1);
  if (active && (hash === 'main' || hash === 'top')) {
    window.scrollTo(0, 0);
    if (hash === 'main') $('main').focus();
    return;
  }
  const node = document.getElementById(hash);
  active = node?.closest('article')?.id || 'overview';
  chapters.forEach(article => { article.hidden = article.id !== active; });
  all('nav a').forEach(a => {
    if (a.hash === '#' + active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  updateTitle();
  updateMotion();
  if (node && node.id !== active && node.closest('article')) node.scrollIntoView();
  else window.scrollTo(0, 0);
}
all('[data-print]').forEach(button => button.onclick = () => {
  all('[data-print]').forEach(b => {
    b.setAttribute('aria-pressed', b === button);
    $('[data-text="' + b.dataset.print + '"]').hidden = b !== button;
  });
});

all('[data-open]').forEach(button => button.onclick = () => {
  const dialog = document.getElementById(button.dataset.open);
  dialog.showModal();
  dialog.scrollTop = 0;
});
all('dialog').forEach(dialog => {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target === dialog) dialog.close();
  };
});

function displayImage(index) {
  position = (index + group.length) % group.length;
  const source = group[position];
  const image = viewer.querySelector('img');
  image.src = source.src;
  image.alt = source.alt;
  viewer.querySelector('output').textContent = (position + 1) + '  /  ' + group.length;
}
all('.zoom').forEach(button => button.onclick = () => {
  group = Array.from(button.closest('article').querySelectorAll('.zoom img'));
  displayImage(group.indexOf(button.querySelector('img')));
  viewer.showModal();
});
viewer.querySelector('.prev').onclick = () => displayImage(position - 1);
viewer.querySelector('.after').onclick = () => displayImage(position + 1);
viewer.onkeydown = event => {
  if (event.key === 'ArrowLeft') displayImage(position - 1);
  if (event.key === 'ArrowRight') displayImage(position + 1);
};
let touch;
viewer.ontouchstart = event => { touch = event.touches.length === 1 ? event.touches[0].clientX : null; };
viewer.ontouchend = event => {
  if (touch === null || event.touches.length) return;
  const delta = event.changedTouches[0].clientX - touch;
  if (Math.abs(delta) > 60) displayImage(position - Math.sign(delta));
};

// The top and skip links keep the chapter's address intact.
all('a[href="#top"],a[href="#main"]').forEach(link => {
  link.onclick = event => {
    event.preventDefault();
    window.scrollTo(0, 0);
    if (link.hash === '#main') $('main').focus({preventScroll:true});
    else $('header .brand').focus({preventScroll:true});
  };
});
all('nav a,.brand').forEach(link => {
  link.onclick = event => {
    if (link.hash === location.hash) {
      event.preventDefault();
      window.scrollTo(0, 0);
    }
  };
});
window.addEventListener('hashchange', route);
setLanguage(initialLanguage());
motionPreference();
route();
