const korean = {
  "Your solved.ac activity,": "solved.ac 풀이 기록을",
  "ready for GitHub.": "GitHub 카드로.",
  "Choose a palette, preview your activity card, and copy it into your README.": "색을 고르고 카드를 미리 본 뒤 README에 붙여 넣을 코드를 복사하세요.",
  "Customize": "카드 설정",
  "solved.ac handle": "solved.ac 아이디",
  "Palette": "색상",
  "Mint": "민트",
  "Blue": "파랑",
  "Violet": "보라",
  "Rose": "장미",
  "Amber": "호박색",
  "Slate": "회청색",
  "Theme": "테마",
  "Light": "라이트",
  "Dark": "다크",
  "Auto": "자동",
  "Card width": "카드 폭",
  "Full": "전체 폭",
  "Half": "반폭",
  "Activity period": "활동 기간",
  "Default": "기본값",
  "3 months": "3개월",
  "6 months": "6개월",
  "1 year": "1년",
  "Card style": "카드 스타일",
  "Classic": "클래식",
  "Garden": "정원",
  "Block Garden": "블록 정원",
  "Forest": "숲",
  "Update preview": "미리보기 갱신",
  "Card preview": "카드 미리보기",
  "Open SVG ↗": "SVG 열기 ↗",
  "Loading example card…": "예시 카드를 불러오는 중…",
  "Reset view": "보기 초기화",
  "Scroll to zoom · Drag to pan": "휠로 확대·축소 · 드래그로 이동",
  "README code": "README 코드",
  "Copy README code": "README 코드 복사",
  "Powered by public solved.ac activity": "solved.ac 공개 풀이 기록 사용",
  "Codegrass home": "Codegrass 홈",
  "Project links": "프로젝트 링크",
  "Forest explorer": "숲 탐색",
  "Zoom out": "축소",
  "Zoom in": "확대",
  "Loading card…": "카드를 불러오는 중…",
  "Could not load the card. Check the handle or try again.": "카드를 불러오지 못했어요. 아이디를 확인하거나 다시 시도해 주세요.",
  "Copied.": "복사했어요.",
  "Code selected. Press Ctrl+C or ⌘C to copy.": "코드를 선택했어요. Ctrl+C 또는 ⌘C로 복사하세요.",
  "solved.ac activity for": "solved.ac 풀이 기록",
  "Codegrass · solved.ac cards for GitHub": "Codegrass · GitHub용 solved.ac 카드",
  "Create a solved.ac activity card and copy the embed for your GitHub README.": "solved.ac 풀이 카드를 만들고 GitHub README에 넣을 코드를 복사하세요."
};
const languageButton = document.querySelector('#language');
const translated = [...document.querySelectorAll('[data-text], [data-label], meta[name="description"]')]
  .map(node => {
    const attribute = node.hasAttribute('data-label') ? 'aria-label' : node.tagName === 'META' ? 'content' : null;
    return { node, attribute, english: attribute ? node.getAttribute(attribute) : node.textContent };
  });
const englishTitle = document.title;
let language = 'en';
try { if (localStorage.getItem('codegrass-language') === 'ko') language = 'ko'; } catch {}

function translate(english) {
  return language === 'ko' ? korean[english] ?? english : english;
}

function statusText(node, english) {
  node.dataset.message = english;
  node.textContent = translate(english);
}

function updateLanguage() {
  document.documentElement.lang = language;
  document.title = translate(englishTitle);
  for (const { node, attribute, english } of translated) {
    if (attribute) node.setAttribute(attribute, translate(english));
    else if (!('message' in node.dataset)) node.textContent = translate(english);
  }
  for (const node of [previewStatus, copyStatus]) {
    if ('message' in node.dataset) statusText(node, node.dataset.message);
  }
  if (!image.hidden) image.alt = `${translate('solved.ac activity for')} ${selection.handle}`;
  languageButton.lang = language === 'ko' ? 'en' : 'ko';
  languageButton.textContent = language === 'ko' ? 'English' : '한국어';
}

languageButton.addEventListener('click', () => {
  language = language === 'ko' ? 'en' : 'ko';
  try { localStorage.setItem('codegrass-language', language); } catch {}
  updateLanguage();
});

const form = document.querySelector('#controls');
const image = document.querySelector('#card');
const openCard = document.querySelector('#open-card');
const previewStatus = document.querySelector('#preview-status');
const embed = document.querySelector('#embed');
const copy = document.querySelector('#copy');
const copyStatus = document.querySelector('#copy-status');
const darkMode = window.matchMedia('(prefers-color-scheme: dark)');
const viewport = document.querySelector('#terrain-view');
const terrainTools = document.querySelector('#terrain-tools');
const zoomOut = document.querySelector('#zoom-out');
const zoomIn = document.querySelector('#zoom-in');
let zoom = 1;
let drag;

function setZoom(next, anchorX = viewport.clientWidth / 2, anchorY = viewport.clientHeight / 2) {
  const old = zoom;
  zoom = Math.min(8, Math.max(1, next < 1.001 ? 1 : next));
  const oldInset = Math.max(0, (viewport.clientWidth - image.offsetWidth) / 2);
  const x = (viewport.scrollLeft + anchorX - oldInset) / old;
  const y = (viewport.scrollTop + anchorY) / old;
  image.style.width = zoom === 1 ? '' : `${Math.min(viewport.offsetWidth, image.naturalWidth) * zoom}px`;
  image.style.maxWidth = zoom === 1 ? (selection.size === 'half' ? '380px' : '760px') : 'none';
  const newInset = Math.max(0, (viewport.clientWidth - image.offsetWidth) / 2);
  viewport.scrollLeft = zoom === 1 ? 0 : x * zoom + newInset - anchorX;
  viewport.scrollTop = zoom === 1 ? 0 : y * zoom - anchorY;
  viewport.classList.toggle('exploring', zoom > 1);
  zoomOut.disabled = zoom === 1;
  zoomIn.disabled = zoom === 8;
}

viewport.addEventListener('wheel', event => {
  if (terrainTools.hidden || event.ctrlKey || !event.deltaY) return;
  const next = zoom * (event.deltaY < 0 ? 1.25 : .8);
  if ((zoom === 1 && next < 1) || (zoom === 8 && next > 8)) return;
  event.preventDefault();
  const bounds = viewport.getBoundingClientRect();
  setZoom(next, event.clientX - bounds.left, event.clientY - bounds.top);
}, { passive: false });

viewport.addEventListener('pointerdown', event => {
  if (terrainTools.hidden || zoom === 1 || event.pointerType === 'touch' || event.button !== 0) return;
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY, left: viewport.scrollLeft, top: viewport.scrollTop };
  viewport.setPointerCapture(event.pointerId);
  viewport.classList.add('dragging');
});
viewport.addEventListener('pointermove', event => {
  if (drag?.id !== event.pointerId) return;
  viewport.scrollLeft = drag.left + drag.x - event.clientX;
  viewport.scrollTop = drag.top + drag.y - event.clientY;
});
viewport.addEventListener('lostpointercapture', () => {
  drag = undefined;
  viewport.classList.remove('dragging');
});
zoomIn.addEventListener('click', () => setZoom(zoom * 1.4));
zoomOut.addEventListener('click', () => setZoom(zoom / 1.4));
document.querySelector('#zoom-reset').addEventListener('click', () => setZoom(1));

let selection;
let requestId = 0;

function cardUrl({ handle, color, size, period, style }, theme) {
  const url = new URL('/api/grass', window.location.origin);
  url.searchParams.set('handle', handle);
  if (color !== 'mint') url.searchParams.set('color', color);
  if (size === 'half') url.searchParams.set('size', size);
  if (style && style !== 'classic') url.searchParams.set('style', style);
  if (period) url.searchParams.set('period', period);
  if (theme === 'dark') url.searchParams.set('theme', 'dark');
  return url.href;
}

function embedCode(settings) {
  if (settings.theme !== 'auto') {
    return `![solved.ac activity](${cardUrl(settings, settings.theme)})`;
  }
  const dark = cardUrl(settings, 'dark').replaceAll('&', '&amp;');
  const light = cardUrl(settings, 'light').replaceAll('&', '&amp;');
  return [
    '<picture>',
    `  <source media="(prefers-color-scheme: dark)" srcset="${dark}">`,
    `  <img alt="solved.ac activity" src="${light}">`,
    '</picture>',
  ].join('\n');
}

function showPreview(settings) {
  const current = ++requestId;
  const theme = settings.theme === 'auto' ? (darkMode.matches ? 'dark' : 'light') : settings.theme;
  const url = cardUrl(settings, theme);
  const pending = new Image();
  image.hidden = true;
  viewport.hidden = true;
  terrainTools.hidden = true;
  statusText(previewStatus, 'Loading card…');
  openCard.removeAttribute('href');
  copy.disabled = true;
  embed.value = '';
  statusText(copyStatus, '');

  pending.onload = () => {
    if (current !== requestId) return;
    image.src = url;
    image.style.maxWidth = settings.size === 'half' ? '380px' : '760px';
    image.alt = `${translate('solved.ac activity for')} ${settings.handle}`;
    image.hidden = false;
    viewport.hidden = false;
    terrainTools.hidden = settings.style !== 'forest';
    setZoom(1);
    statusText(previewStatus, '');
    openCard.href = url;
    embed.value = embedCode(settings);
    copy.disabled = false;
  };
  pending.onerror = () => {
    if (current !== requestId) return;
    statusText(previewStatus, 'Could not load the card. Check the handle or try again.');
  };
  pending.src = url;
}

function update() {
  selection = Object.fromEntries(new FormData(form));
  showPreview(selection);
}

form.addEventListener('submit', event => {
  event.preventDefault();
  update();
});
form.addEventListener('change', event => {
  if (event.target.tagName === 'SELECT' && form.checkValidity()) update();
});
darkMode.addEventListener('change', () => {
  if (selection?.theme === 'auto') showPreview(selection);
});
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(embed.value);
    statusText(copyStatus, 'Copied.');
  } catch {
    embed.focus();
    embed.select();
    statusText(copyStatus, 'Code selected. Press Ctrl+C or ⌘C to copy.');
  }
});
updateLanguage();
update();
