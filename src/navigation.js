const controls = [
  'input', 'textarea', 'select', 'option', 'audio', 'video', 'iframe',
  '[role="slider"]', '[role="spinbutton"]', '[role="textbox"]', '[role="tablist"]',
  '[role="listbox"]', '[role="combobox"]', '[role="menu"]', '[role="radiogroup"]',
  '[role="tree"]', '[role="grid"]', '[role="application"]'
].join(',');
const actionable = [
  'button', 'a[href]', 'summary', 'label', '[role="button"]', '[role="link"]',
  '[role="switch"]', '[role="checkbox"]', '[role="tab"]', '[data-go]', '[data-step]'
].join(',');

// Preserve native scrolling in long portrait scenes, even with focus on the footer.
function canScroll(target, direction) {
  const stage = document.getElementById('stage');
  let node = stage?.contains(target) ? target : stage;
  while (node) {
    const extra = node.scrollHeight - node.clientHeight;
    if (extra > 1 && /auto|scroll/.test(getComputedStyle(node).overflowY) &&
        (direction > 0 ? extra - node.scrollTop > 1 : node.scrollTop > 1)) return node;
    if (node === stage) break;
    node = node.parentElement;
  }
}

export function setupNavigation(scenes, render, modalOpen, closeModal) {
  const positions = new Map(scenes.map(({id}, i) => [id, i]));
  const listeners = new AbortController();
  const { signal } = listeners;
  let index = -1;
  let touch;

  function show(next) {
    touch = null;
    if (modalOpen()) closeModal();
    if (next === index) return;
    const direction = index < 0 ? 0 : Math.sign(next - index);
    index = next;
    render(scenes[index], index, direction);
  }

  function fromURL() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { /* Invalid fragment. */ }
    const next = positions.get(id) ?? 0;
    if (!positions.has(id)) {
      history.replaceState(history.state, '', '#' + encodeURIComponent(scenes[0].id));
    }
    if (index !== next) show(next);
  }

  function go(id) {
    const next = positions.get(id);
    if (next === undefined) return;
    if (index !== next) history.pushState(null, '', '#' + encodeURIComponent(id));
    show(next);
  }
  function step(delta) {
    const scene = scenes[index + delta];
    if (scene) go(scene.id);
  }

  function click(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.altKey || event.shiftKey) return;
    const link = event.target.closest?.('[data-go],[data-step]');
    if (!link || link.matches(':disabled,[aria-disabled="true"]')) return;
    event.preventDefault();
    if (link.hasAttribute('data-go')) go(link.dataset.go);
    else step(Number(link.dataset.step));
  }

  function keydown(event) {
    const { key, target } = event;
    if (event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey ||
        event.metaKey || (event.shiftKey && key !== ' ')) return;
    if (modalOpen()) {
      if (key === 'Escape') {
        event.preventDefault();
        closeModal();
      }
      return;
    }
    if (target.isContentEditable || target.closest?.(controls)) return;
    if (key === ' ' && target.closest?.(actionable)) return;
    const directions = {
      ArrowLeft: -1, ArrowRight: 1, ArrowDown: 1, ArrowUp: -1,
      PageDown: 1, PageUp: -1, ' ': event.shiftKey ? -1 : 1
    };
    const delta = directions[key];
    if (!delta && key !== 'Home' && key !== 'End') return;
    if (delta && key !== 'ArrowLeft' && key !== 'ArrowRight') {
      const scroller = canScroll(target, delta);
      if (scroller) {
        if (!scroller.contains(target)) {
          event.preventDefault();
          scroller.scrollBy(0, delta * (key.startsWith('Arrow') ? 48 : scroller.clientHeight * .85));
        }
        return;
      }
    }
    event.preventDefault();
    if (event.repeat) return;
    if (delta) step(delta);
    else go(scenes[key === 'Home' ? 0 : scenes.length - 1].id);
  }

  function touchstart(event) {
    touch = null;
    const { target, touches } = event;
    if (touches.length !== 1 || modalOpen() || !target.closest?.('#stage') ||
        target.isContentEditable || target.closest(controls + ',' + actionable + ',[data-noswipe]')) return;
    const start = touches[0];
    // Leave the screen edges to the browser's back/forward gestures.
    if (start.clientX > 20 && start.clientX < window.innerWidth - 20) touch = start;
  }
  function touchend(event) {
    const start = touch;
    touch = null;
    if (!start || event.touches.length || modalOpen() || event.defaultPrevented) return;
    const end = event.changedTouches[0];
    if (start.identifier !== end.identifier) return;
    const dx = end.clientX - start.clientX;
    const dy = end.clientY - start.clientY;
    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.6) step(dx < 0 ? 1 : -1);
  }

  window.addEventListener('popstate', fromURL, {signal});
  window.addEventListener('hashchange', fromURL, {signal});
  document.addEventListener('click', click, {signal});
  document.addEventListener('keydown', keydown, {signal});
  document.addEventListener('touchstart', touchstart, {signal, passive: true});
  document.addEventListener('touchend', touchend, {signal, passive: true});
  document.addEventListener('touchcancel', () => { touch = null; }, {signal, passive: true});
  fromURL();
  return { go, step, current: () => scenes[index], dispose: () => listeners.abort() };
}
