// src/nova/render.js
import { createEffect } from './reactivity.js';

export function render(component, container) {
  container.innerHTML = '';
  const root = component();
  container.appendChild(root);
}

export function createElement(tag, props, ...children) {
  const el = document.createElement(tag);
  
  for (const [key, value] of Object.entries(props || {})) {
    if (key.startsWith('on')) {
      el.addEventListener(key.slice(2).toLowerCase(), value);
    } else if (typeof value === 'function') {
      createEffect(() => (el[key] = value())); // Reactive attribute
    } else {
      el[key] = value;
    }
  }

  for (const child of children) {
    if (typeof child === 'function') {
      const textNode = document.createTextNode('');
      createEffect(() => (textNode.nodeValue = child())); // Reactive text
      el.appendChild(textNode);
    } else if (child instanceof Node) {
      el.appendChild(child);
    } else {
      el.appendChild(document.createTextNode(String(child)));
    }
  }

  return el;
}
