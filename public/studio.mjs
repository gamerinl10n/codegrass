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
  previewStatus.textContent = 'Loading card…';
  openCard.removeAttribute('href');
  copy.disabled = true;
  embed.value = '';
  copyStatus.textContent = '';

  pending.onload = () => {
    if (current !== requestId) return;
    image.src = url;
    image.style.maxWidth = settings.size === 'half' ? '380px' : '760px';
    image.alt = `solved.ac activity for ${settings.handle}`;
    image.hidden = false;
    viewport.hidden = false;
    terrainTools.hidden = settings.style !== 'forest';
    setZoom(1);
    previewStatus.textContent = '';
    openCard.href = url;
    embed.value = embedCode(settings);
    copy.disabled = false;
  };
  pending.onerror = () => {
    if (current !== requestId) return;
    previewStatus.textContent = 'Could not load the card. Check the handle or try again.';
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
    copyStatus.textContent = 'Copied.';
  } catch {
    embed.focus();
    embed.select();
    copyStatus.textContent = 'Code selected. Press Ctrl+C or ⌘C to copy.';
  }
});
update();
