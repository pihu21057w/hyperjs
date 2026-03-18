// src/hyper/store.js
import { createSignal } from './reactivity.js';

// Global state management & reactive stores
export function createStore(initialState) {
  const [state, setState] = createSignal(initialState);

  const setStore = (keyOrUpdater, value) => {
    setState((prev) => {
      const next = typeof prev === 'object' ? { ...prev } : prev;
      if (typeof keyOrUpdater === 'function') {
        return keyOrUpdater(next);
      }
      next[keyOrUpdater] = value;
      return next;
    });
  };

  return [state, setStore];
}

// Built-in form handling
export function useForm(initialValues = {}) {
  const [values, setValues] = createStore(initialValues);
  const [errors, setErrors] = createStore({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues(name, value);
  };

  return { values, errors, setValues, setErrors, handleChange };
}
