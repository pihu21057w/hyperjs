// src/hyper/lifecycle.js
// Component lifecycle hooks
let currentComponentContext = null;

export function onMount(fn) {
  if (currentComponentContext) {
    currentComponentContext.onMount.push(fn);
  } else {
    // If not in component creation block, just run it
    requestAnimationFrame(fn);
  }
}

export function onCleanup(fn) {
  if (currentComponentContext) {
    currentComponentContext.onCleanup.push(fn);
  }
}

export function setupComponentContext(fn) {
  const previous = currentComponentContext;
  const context = { onMount: [], onCleanup: [] };
  currentComponentContext = context;
  
  const result = fn();
  
  // Schedule mount
  for (const mountFn of context.onMount) {
    requestAnimationFrame(mountFn);
  }
  
  currentComponentContext = previous;
  return { node: result, cleanup: () => context.onCleanup.forEach(f => f()) };
}
