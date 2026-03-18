// src/hyper/context.js
// Basic Context API
const contextStack = [];

export function createContext(defaultValue) {
  const context = {
    Provider: ({ value, children }) => {
      // Basic implementation for context stacking logic
      contextStack.push({ context, value });
      const el = children;
      contextStack.pop();
      return el;
    },
    defaultValue,
  };
  return context;
}

export function useContext(context) {
  const provider = contextStack.find(item => item.context === context);
  if (provider) return provider.value;
  return context.defaultValue;
}
