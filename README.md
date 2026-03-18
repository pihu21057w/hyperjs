# HyperJS ⚡

A blazing-fast, fine-grained reactive JavaScript framework with **zero virtual DOM overhead**. Highly inspired by SolidJS and React, built for the modern Node.js ecosystem.

## 🌟 Features

- **⚡ Fine-grained Reactivity**: `createSignal`, `createEffect`, and `createMemo` update the DOM exactly where needed, without Virtual DOM diffing.
- **🧩 Reusable Components**: Build UI through isolated, functional components with reactive props.
- **🗺️ Built-in Router**: File-ready, lightweight browser history router with Dynamic Routes (`/user/:id`) and Lazy Loading natively supported.
- **💾 Global Store**: Centralized, deeply reactive state-management out of the box (`createStore`).
- **🪝 Lifecycle Hooks**: Predictable connection to the DOM lifecycle (`onMount`, `onCleanup`).
- **📦 Ecosystem Ready**: Developed using standard ESModules; ready to drop into Vite, Webpack, or Rollup immediately and supports Tailwind natively.

## 🚀 Installation & Setup

1. **Install via npm:**
   *(Package publishing soon!)*
   ```bash
   npm install hyperjs
   ```

2. **Basic Setup with Vite:**

   *`index.html`*
   ```html
   <div id="app"></div>
   <script type="module" src="/src/main.js"></script>
   ```

   *`src/main.js`*
   ```javascript
   import { render } from 'hyperjs';
   import { App } from './App.js';

   const root = document.getElementById('app');
   render(() => App({}), root);
   ```

## 💻 Quick Start Guide

### 1. Components and Reactivity
HyperJS components are simply functions that return DOM Elements using `createElement` (or via JSX with our upcoming plugin).

```javascript
import { createSignal, createElement } from 'hyperjs';

export function Counter() {
  const [count, setCount] = createSignal(0);

  return createElement('div', { className: 'my-counter' },
    createElement('h2', {}, () => `Count: ${count()}`),
    createElement('button', {
      onClick: () => setCount(c => c + 1)
    }, 'Increment')
  );
}
```

### 2. Global Stores
No need for Redux. Built-in global state stores keep data synced across the app:

```javascript
import { createStore } from 'hyperjs';

export const [userStore, setUserStore] = createStore({
  name: 'Leo',
  status: 'online'
});

// Update the store anywhere:
// setUserStore('status', 'offline')
```

### 3. File-Based Native Router
Include scalable app navigation effortlessly.

```javascript
import { Router, lazy, Link, createElement } from 'hyperjs';

// Lazy load your pages
const Home = lazy(() => import('./pages/Home.js'));
const Dashboard = lazy(() => import('./pages/Dashboard.js'));

const routes = [
  { path: '/', component: Home },
  { path: '/dashboard/:id', component: Dashboard }
];

export function App() {
  return createElement('div', {},
    createElement('nav', {}, Link({ to: '/' }, 'Home')),
    Router({ routes })
  );
}
```

## 🛠️ Internal Framework Structure (`src/hyper`)
If cloning this repository:
- `reactivity.js`: The signal-based proxy engine.
- `render.js`: Component attachment and raw target initialization.
- `router.js`: Custom `history.pushState` API and Route parser.
- `store.js`: Centralized complex state variables.
- `lifecycle.js`: `onMount` and `onCleanup` DOM attachment loops.

## 🤝 Contributing
1. Fork the repo.
2. Build something amazing within the `src/` playground using `npm run dev`.
3. Submit a Pull Request.

## 📜 License
MIT © Aditya Pandey
