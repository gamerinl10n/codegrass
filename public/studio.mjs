import { translate, statusText, updateLanguage } from './studio-language.mjs';
import { createDropdown } from './studio-dropdown.mjs';
import { viewport, terrainTools, resetExplorer } from './forest-explorer.mjs';

const form = document.querySelector('#controls');
const image = document.querySelector('#card');
const previewStatus = document.querySelector('#preview-status');
const embed = document.querySelector('#embed');
const copy = document.querySelector('#copy');
const share = document.querySelector('#share');
const shareLink = document.querySelector('#share-link');
const shareStatus = document.querySelector('#share-status');
const copyStatus = document.querySelector('#copy-status');
const darkMode = window.matchMedia('(prefers-color-scheme: dark)');
let selection;
let previewRequest;

function cardUrl({ handle, color, size, period, style }, theme) {
  const url = new URL('/api/grass', window.location.origin);
  url.searchParams.set('handle', handle);
  if (color !== 'mint') url.searchParams.set('color', color);
  if (size === 'half') url.searchParams.set('size', size);
  if (style) url.searchParams.set('style', style);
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

function clearPreview(message) {
  viewport.querySelector('svg')?.remove();
  image.hidden = true;
  viewport.hidden = true;
  terrainTools.hidden = true;
  statusText(previewStatus, message);
  copy.disabled = true;
  embed.value = '';
  statusText(copyStatus, '');
  share.disabled = true;
  shareLink.hidden = true;
  statusText(shareStatus, '');
}

form.elements.handle.addEventListener('input', () => {
  previewRequest?.abort();
  selection = null;
  shareLink.value = '';
  clearPreview('Update the preview to use this handle.');
});

async function showPreview(settings) {
  previewRequest?.abort();
  const request = new AbortController();
  previewRequest = request;
  const theme = settings.theme === 'auto' ? (darkMode.matches ? 'dark' : 'light') : settings.theme;
  const url = cardUrl(settings, theme);
  clearPreview('Loading card…');

  try {
    let card = image;
    if (settings.style === 'forest' || settings.style === 'winter-forest') {
      const response = await fetch(url, { signal: request.signal });
      if (request.signal.aborted) return;
      if (response.status === 503) {
        statusText(previewStatus, response.headers.has('Retry-After')
          ? 'Too many requests. Try again in a minute.'
          : 'This deployment needs solved.ac credentials. Contact the site owner.');
        return;
      }
      if (response.status === 404) {
        statusText(previewStatus, 'Handle not found. Check your solved.ac handle.');
        return;
      }
      if (!response.ok) throw new Error(`Card request failed (${response.status})`);
      const source = await response.text();
      card = new DOMParser().parseFromString(source, 'image/svg+xml').documentElement;
      if (card.namespaceURI !== 'http://www.w3.org/2000/svg' || card.localName !== 'svg') throw new Error('Invalid card SVG');
    } else {
      const pending = new Image();
      pending.src = url;
      await pending.decode();
    }
    if (request.signal.aborted) return;
    if (card === image) {
      image.src = url;
      image.alt = `${translate('solved.ac activity for')} ${settings.handle}`;
      image.hidden = false;
    } else {
      viewport.append(card);
      labelForestDays();
    }
    viewport.hidden = false;
    terrainTools.hidden = card === image;
    resetExplorer(settings.size, card);
    statusText(previewStatus, '');
    embed.value = embedCode(settings);
    copy.disabled = false;
    share.disabled = false;
  } catch {
    if (request.signal.aborted) return;
    statusText(previewStatus, 'Could not load the card. Check the handle or try again.');
  }
}

function labelForestDays() {
  const lang = document.documentElement.lang;
  const dateFormat = new Intl.DateTimeFormat(lang, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
  const numberFormat = new Intl.NumberFormat(lang);
  for (const title of viewport.querySelectorAll('title[data-day]')) {
    const date = dateFormat.format(new Date(title.dataset.day));
    const count = numberFormat.format(Number(title.dataset.count));
    title.textContent = lang === 'ko' ? `${date} · ${count}문제 해결` : `${date} · ${count} solved`;
  }
}

function update() {
  selection = Object.fromEntries(new FormData(form));
  const url = new URL(window.location.href);
  for (const [name, value] of Object.entries(selection)) {
    if (value) url.searchParams.set(name, value);
    else url.searchParams.delete(name);
  }
  window.history.replaceState(null, '', url);
  shareLink.value = url.href;
  statusText(shareStatus, '');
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
share.addEventListener('click', async () => {
  statusText(shareStatus, '');
  try {
    await navigator.clipboard.writeText(shareLink.value);
    statusText(shareStatus, 'Share link copied.');
  } catch {
    shareLink.hidden = false;
    shareLink.focus();
    shareLink.select();
    statusText(shareStatus, 'Share link selected. Press Ctrl+C or ⌘C to copy.');
  }
});

const query = new URL(window.location.href).searchParams;
for (const field of form.elements) {
  const value = query.get(field.name);
  if (!field.name || value === null) continue;
  if (field.tagName === 'SELECT') {
    if ([...field.options].some(option => option.value === value)) field.value = value;
  } else if (field.name === 'handle' && /^[a-zA-Z0-9_]{1,32}$/.test(value)) {
    field.value = value;
  }
}
const dropdowns = [...form.querySelectorAll('select')].map(createDropdown);
function refreshLocalizedPreview() {
  for (const sync of dropdowns) sync();
  labelForestDays();
  if (selection && !image.hidden) image.alt = `${translate('solved.ac activity for')} ${selection.handle}`;
}
updateLanguage();
refreshLocalizedPreview();
document.querySelector('#language').addEventListener('languagechange', refreshLocalizedPreview);
update();
