/** Tiny hyperscript + render helpers. No framework, no build step. */

const SVG_NS = 'http://www.w3.org/2000/svg';
const SVG_TAGS = new Set(['svg', 'g', 'path', 'circle', 'rect', 'line', 'text', 'polygon', 'defs', 'linearGradient', 'stop']);

/**
 * Custom properties (`--team`, `--i`, …) have to go through setProperty —
 * assigning them onto the style object silently does nothing, which quietly
 * strips every team colour from the page.
 */
function setStyle(el, style) {
  for (const [key, value] of Object.entries(style)) {
    if (value === null || value === undefined) continue;
    if (key.startsWith('--')) el.style.setProperty(key, String(value));
    else el.style[key] = value;
  }
}

export function h(tag, props = {}, ...children) {
  const el = SVG_TAGS.has(tag) ? document.createElementNS(SVG_NS, tag) : document.createElement(tag);

  for (const [key, value] of Object.entries(props || {})) {
    if (value === null || value === undefined || value === false) continue;
    if (key === 'class') el.setAttribute('class', Array.isArray(value) ? value.filter(Boolean).join(' ') : value);
    else if (key === 'style' && typeof value === 'object') setStyle(el, value);
    else if (key === 'dataset') Object.assign(el.dataset, value);
    else if (key.startsWith('on') && typeof value === 'function') el.addEventListener(key.slice(2).toLowerCase(), value);
    else if (key === 'html') el.innerHTML = value;
    else if (key in el && !SVG_TAGS.has(tag) && typeof value !== 'object') el[key] = value;
    else el.setAttribute(key, value);
  }

  const add = (child) => {
    if (child === null || child === undefined || child === false) return;
    if (Array.isArray(child)) return child.forEach(add);
    el.appendChild(child instanceof Node ? child : document.createTextNode(String(child)));
  };
  children.forEach(add);
  return el;
}

/** Replace a container's contents, keeping the value of any named sticky input. */
export function render(container, ...nodes) {
  const memo = new Map();
  container.querySelectorAll('[data-sticky]').forEach((input) => {
    memo.set(input.dataset.sticky, { value: input.value, focused: document.activeElement === input });
  });

  container.replaceChildren(...nodes.filter(Boolean));

  container.querySelectorAll('[data-sticky]').forEach((input) => {
    const prev = memo.get(input.dataset.sticky);
    if (!prev) return;
    if (input.dataset.keep !== 'false') input.value = prev.value;
    if (prev.focused) {
      input.focus();
      if (input.setSelectionRange && input.type === 'text') {
        const end = input.value.length;
        try {
          input.setSelectionRange(end, end);
        } catch {
          /* number inputs refuse selection ranges in some browsers */
        }
      }
    }
  });
  return container;
}

/** Clamp a numeric input's value into range. */
export const clampNum = (v, min, max) => Math.min(max, Math.max(min, Number.isFinite(+v) ? Math.round(+v) : min));

/** Mix a hex colour with black/white — used for tile gradients. */
export function shade(hex, amount) {
  const n = parseInt(hex.replace('#', ''), 16);
  const to = amount > 0 ? 255 : 0;
  const p = Math.abs(amount);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => Math.round(c + (to - c) * p));
  return `rgb(${ch.join(',')})`;
}
