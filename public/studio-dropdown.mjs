export function createDropdown(select) {
  const label = select.labels[0];
  const wrapper = document.createElement('div');
  wrapper.className = 'dropdown';
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.id = `${select.id}-trigger`;
  trigger.className = 'dropdown-trigger';

  label.id = `${select.id}-label`;
  label.htmlFor = trigger.id;
  trigger.setAttribute('aria-labelledby', `${label.id} ${trigger.id}`);
  trigger.setAttribute('aria-haspopup', 'listbox');
  trigger.setAttribute('aria-expanded', 'false');

  const list = document.createElement('div');
  list.id = `${select.id}-listbox`;
  list.className = 'dropdown-menu';
  list.hidden = true;
  list.setAttribute('role', 'listbox');
  list.setAttribute('aria-labelledby', label.id);
  trigger.setAttribute('aria-controls', list.id);

  function close(restoreFocus = false) {
    list.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    if (restoreFocus) trigger.focus();
  }

  const items = [...select.options].map((option, index) => {
    const item = document.createElement('button');
    item.type = 'button';
    item.tabIndex = -1;
    item.setAttribute('role', 'option');
    if (select.name === 'color') item.dataset.color = option.value;
    item.addEventListener('click', () => {
      const changed = select.selectedIndex !== index;
      select.selectedIndex = index;
      sync();
      close(true);
      if (changed) select.dispatchEvent(new Event('change', { bubbles: true }));
    });
    list.append(item);
    return item;
  });

  function sync() {
    trigger.textContent = select.selectedOptions[0].textContent;
    if (select.name === 'color') trigger.dataset.color = select.value;
    for (const [index, item] of items.entries()) {
      item.textContent = select.options[index].textContent;
      item.setAttribute('aria-selected', String(index === select.selectedIndex));
    }
  }

  function open(index = select.selectedIndex) {
    list.hidden = false;
    const { top, bottom } = trigger.getBoundingClientRect();
    const below = window.innerHeight - bottom;
    const above = top;
    const flip = below < list.scrollHeight + 8 && above > below;
    list.classList.toggle('above', flip);
    list.style.setProperty('--available-height', `${Math.max(54, (flip ? above : below) - 12)}px`);
    trigger.setAttribute('aria-expanded', 'true');
    items[index].focus({ preventScroll: true });
    items[index].scrollIntoView({ block: 'nearest' });
  }

  trigger.addEventListener('click', () => {
    if (list.hidden) open();
    else close();
  });

  wrapper.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !list.hidden) {
      event.preventDefault();
      close(true);
      return;
    }
    const index = list.hidden ? select.selectedIndex : items.indexOf(document.activeElement);
    const next = {
      ArrowDown: Math.min(index + 1, items.length - 1),
      ArrowUp: Math.max(index - 1, 0),
      Home: 0,
      End: items.length - 1,
    }[event.key];
    if (typeof next === 'number') {
      event.preventDefault();
      open(list.hidden && event.key.startsWith('Arrow') ? select.selectedIndex : next);
    }
  });

  wrapper.addEventListener('focusout', event => {
    if (!wrapper.contains(event.relatedTarget)) close();
  });
  document.addEventListener('pointerdown', event => {
    if (!wrapper.contains(event.target)) close();
  });

  select.hidden = true;
  select.after(wrapper);
  wrapper.append(trigger, list);
  sync();
  return sync;
}
