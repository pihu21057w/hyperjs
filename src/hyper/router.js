// src/hyper/router.js
import { createSignal, createEffect } from './reactivity.js';
import { createElement } from './render.js';

// Global router store
const [currentPath, setCurrentPath] = createSignal(window.location.pathname);

window.addEventListener('popstate', () => {
  setCurrentPath(window.location.pathname);
});

export function navigate(to) {
  window.history.pushState({}, '', to);
  setCurrentPath(to);
}

// Router component
export function Router({ routes }) {
  const [Component, setComponent] = createSignal(null);
  const [params, setParams] = createSignal({});

  createEffect(() => {
    const path = currentPath();
    let matchFound = false;

    // Very naive dynamic routing parser (e.g., /user/:id)
    for (const route of routes) {
      const keys = [];
      const regexPath = route.path.replace(/:([^/]+)/g, (match, key) => {
        keys.push(key);
        return '([^/]+)';
      });
      const regex = new RegExp(`^${regexPath}$`);
      const match = path.match(regex);

      if (match) {
        matchFound = true;
        const p = {};
        keys.forEach((key, index) => {
          p[key] = match[index + 1];
        });
        setParams(p);
        setComponent(() => route.component);
        break;
      }
    }

    if (!matchFound) {
      setComponent(() => () => createElement('div', {}, '404 - Not Found'));
    }
  });

  return createElement('div', { id: 'router-view' }, () => {
    const Comp = Component();
    return Comp ? Comp({ params: params() }) : createElement('span', {}, 'Loading...');
  });
}

// Preloading/Lazy loading components
export function lazy(importer) {
  return function LazyComponent(props) {
    const [comp, setComp] = createSignal(null);
    importer().then(module => setComp(() => module.default));
    
    return createElement('div', {}, () => {
      const C = comp();
      return C ? C(props) : createElement('div', { className: 'animate-pulse' }, 'Loading component...');
    });
  }
}

export function Link({ to, children }) {
  return createElement('a', {
    href: to,
    onClick: (e) => {
      e.preventDefault();
      navigate(to);
    }
  }, ...children);
}
