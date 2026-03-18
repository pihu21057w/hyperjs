// src/nova/reactivity.js
let currentEffect = null;

export function createSignal(initialValue) {
  let value = initialValue;
  const subscribers = new Set();

  const getter = () => {
    if (currentEffect) {
      subscribers.add(currentEffect);
    }
    return value;
  };

  const setter = (newValue) => {
    value = typeof newValue === 'function' ? newValue(value) : newValue;
    for (const sub of subscribers) {
      sub();
    }
  };

  return [getter, setter];
}

export function createEffect(fn) {
  currentEffect = fn;
  fn(); // Run immediately to track dependencies
  currentEffect = null;
}

export function createComputed(fn) {
  const [value, setValue] = createSignal();
  createEffect(() => setValue(fn()));
  return value;
}

// Automatic memoization
export function createMemo(fn) {
  const [value, setValue] = createSignal();
  createEffect(() => setValue(fn()));
  return () => value();
}

// Basic Error boundary support
export function catchError(fn, errorHandler) {
  try {
    return fn();
  } catch (err) {
    return errorHandler(err);
  }
}
