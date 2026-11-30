const form = document.querySelector('#controls');
const image = document.querySelector('#card');
const openCard = document.querySelector('#open-card');
const previewStatus = document.querySelector('#preview-status');
const embed = document.querySelector('#embed');
const copy = document.querySelector('#copy');
const copyStatus = document.querySelector('#copy-status');
const darkMode = window.matchMedia('(prefers-color-scheme: dark)');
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
