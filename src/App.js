import { createElement } from './hyper/render.js';
import Counter from './components/Counter.js';

export function App() {
  return createElement('main', { className: 'min-h-screen w-full flex flex-col items-center justify-center p-6 bg-gradient-to-b from-gray-50 to-gray-100 text-gray-800 font-sans selection:bg-indigo-300' },
    
    // Header section with animated logo
    createElement('div', { className: 'flex flex-col items-center mb-16 animate-fade-in-up' },
      createElement('div', { className: 'relative mb-8 group' },
        createElement('div', { className: 'absolute -inset-1 rounded-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-600 blur-xl opacity-60 group-hover:opacity-100 transition duration-1000 animate-pulse' }),
        createElement('div', { className: 'relative w-40 h-40 bg-white rounded-full flex flex-col items-center justify-center shadow-2xl overflow-hidden' },
          createElement('span', { className: 'text-7xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-br from-cyan-500 to-indigo-600' }, 'H')
        )
      ),
      createElement('h1', { className: 'text-5xl font-extrabold tracking-tight text-center sm:text-7xl mb-6' }, 
        'Welcome to ',
        createElement('span', { className: 'bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600' }, 'HyperJS')
      ),
      createElement('p', { className: 'text-2xl text-gray-500 text-center max-w-3xl leading-relaxed' },
        'A blazing-fast, fine-grained reactive framework with ',
        createElement('strong', { className: 'text-gray-800 font-semibold' }, 'zero virtual DOM overhead.')
      )
    ),

    // Grid section for framework features
    createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl mb-16' },
      
      createElement('div', { className: 'p-8 bg-white/70 backdrop-blur-md rounded-3xl shadow-lg border border-white/40 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group' },
        createElement('div', { className: 'w-16 h-16 bg-gradient-to-br from-cyan-100 to-cyan-50 rounded-2xl flex items-center justify-center mb-6 text-cyan-600 text-3xl shadow-sm group-hover:scale-110 transition-transform' }, '⚡'),
        createElement('h3', { className: 'text-xl font-bold mb-3 text-gray-900' }, 'Fine-grained Reactivity'),
        createElement('p', { className: 'text-gray-600 leading-relaxed' }, 'Direct signals-to-DOM updates. Changing state only updates exactly what needs to change, with no vDOM diffing overhead.')
      ),

      createElement('div', { className: 'p-8 bg-white/70 backdrop-blur-md rounded-3xl shadow-lg border border-white/40 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group' },
         createElement('div', { className: 'w-16 h-16 bg-gradient-to-br from-indigo-100 to-indigo-50 rounded-2xl flex items-center justify-center mb-6 text-indigo-600 text-3xl shadow-sm group-hover:scale-110 transition-transform' }, '📦'),
         createElement('h3', { className: 'text-xl font-bold mb-3 text-gray-900' }, 'Full Node Ecosystem'),
         createElement('p', { className: 'text-gray-600 leading-relaxed' }, 'First-class support for Vite, Tailwind CSS, built-in Hot Module Reloading, and seamless npm package integration.')
      ),
      
      createElement('div', { className: 'p-8 bg-white/70 backdrop-blur-md rounded-3xl shadow-lg border border-white/40 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group md:col-span-2 lg:col-span-1' },
         createElement('div', { className: 'w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-50 rounded-2xl flex items-center justify-center mb-6 text-purple-600 text-3xl shadow-sm group-hover:scale-110 transition-transform' }, '🧩'),
         createElement('h3', { className: 'text-xl font-bold mb-3 text-gray-900' }, 'Component Architecture'),
         createElement('p', { className: 'text-gray-600 leading-relaxed' }, 'Build robust UIs with reusable components, a unidirectional data flow via props, and a scalable file-routing architecture.')
      )
    ),

    // Interactive Demo
    createElement('div', { className: 'w-full max-w-lg bg-white p-8 sm:p-12 rounded-3xl shadow-2xl border border-gray-100' },
      createElement('div', { className: 'flex items-center space-x-3 mb-8' },
        createElement('div', { className: 'w-3 h-3 bg-red-400 rounded-full' }),
        createElement('div', { className: 'w-3 h-3 bg-yellow-400 rounded-full' }),
        createElement('div', { className: 'w-3 h-3 bg-green-400 rounded-full' }),
        createElement('span', { className: 'ml-2 text-sm font-mono text-gray-400' }, 'Reactive Counter Demo')
      ),
      Counter({ initialCount: 0 })
    ),
    
    // Footer CTA
    createElement('div', { className: 'mt-16 flex flex-col items-center gap-4' },
      createElement('div', { className: 'flex space-x-4' },
         createElement('a', { 
           href: '#', 
           className: 'px-8 py-4 bg-gray-900 text-white font-bold rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-200 hover:bg-gray-800' 
         }, 'Read the Docs'),
         createElement('a', { 
           href: 'https://github.com', 
           className: 'px-8 py-4 bg-white text-gray-900 font-bold border border-gray-200 rounded-full shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-200 hover:bg-gray-50' 
         }, 'GitHub Repository')
      ),
      createElement('p', { className: 'text-center text-gray-400 text-sm mt-8' }, 
        'Generated by the HyperJS App Builder \u00B7 Edit ', 
        createElement('code', { className: 'bg-gray-100 px-2 py-1 rounded text-gray-600 font-mono text-xs' }, 'src/App.js'), 
        ' to begin.'
      )
    )
  );
}
