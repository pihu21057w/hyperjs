import { createSignal } from '../hyper/reactivity.js';
import { createElement } from '../hyper/render.js';

export default function Counter(props) {
  const [count, setCount] = createSignal(props.initialCount || 0);

  return createElement('div', { className: 'p-6 bg-blue-50 border border-blue-200 rounded-lg text-center' },
    createElement('h2', { className: 'text-2xl font-bold mb-4 text-blue-800' }, () => `Count is: ${count()}`),
    createElement('button', {
      className: 'px-6 py-2 bg-blue-600 text-white font-semibold rounded shadow-sm hover:bg-blue-700 transition-colors',
      onClick: () => setCount(c => c + 1)
    }, 'Increment')
  );
}
