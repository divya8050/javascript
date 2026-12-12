const { createReactiveState } = require('./01-core');

function createUIStore(initialData) {
  const listeners = [];

  const state = createReactiveState(initialData, (prop, newVal, oldVal) => {
    listeners.forEach(cb => cb({ prop, newVal, oldVal, state }));
  });

  return {
    state,
    subscribe(cb) {
      listeners.push(cb);
      return () => {
        const index = listeners.indexOf(cb);
        if (index > -1) listeners.splice(index, 1);
      };
    }
  };
}

module.exports = { createUIStore };