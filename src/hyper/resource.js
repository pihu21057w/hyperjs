// src/hyper/resource.js
import { createSignal } from './reactivity.js';

// Built-in Data Fetching
export function createResource(fetcher) {
  const [data, setData] = createSignal(null);
  const [loading, setLoading] = createSignal(true);
  const [error, setError] = createSignal(null);

  fetcher()
    .then((result) => {
      setData(result);
      setLoading(false);
    })
    .catch((err) => {
      setError(err);
      setLoading(false);
    });

  return [data, { loading, error }];
}

// Built-in API Integration / Axios-like utility
export const api = {
  get: async (url) => {
    const res = await fetch(url);
    if (!res.ok) throw new Error(res.statusText);
    return res.json();
  }
};
