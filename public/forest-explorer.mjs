export const viewport = document.querySelector('#terrain-view');
export const terrainTools = document.querySelector('#terrain-tools');
const zoomOut = document.querySelector('#zoom-out');
const zoomIn = document.querySelector('#zoom-in');
let card = document.querySelector('#card');
let baseWidth = 760;
let zoom = 1;
let drag;

function setZoom(next, anchorX = viewport.clientWidth / 2, anchorY = viewport.clientHeight / 2) {
  const old = zoom;
  zoom = Math.min(8, Math.max(1, next < 1.001 ? 1 : next));
  const oldInset = Math.max(0, (viewport.clientWidth - card.getBoundingClientRect().width) / 2);
  const x = (viewport.scrollLeft + anchorX - oldInset) / old;
  const y = (viewport.scrollTop + anchorY) / old;
  card.style.width = zoom === 1 ? '' : `${Math.min(viewport.offsetWidth, baseWidth) * zoom}px`;
  card.style.maxWidth = zoom === 1 ? baseWidth + 'px' : 'none';
  const newInset = Math.max(0, (viewport.clientWidth - card.getBoundingClientRect().width) / 2);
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

export function resetExplorer(size, element) {
  card = element;
  baseWidth = size === 'half' ? 380 : 760;
  setZoom(1);
}

