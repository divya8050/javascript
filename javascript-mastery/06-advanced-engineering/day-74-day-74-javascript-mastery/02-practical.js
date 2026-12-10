const { createSignal, createEffect } = require('./01-core');

function createStore(initialState) {
  const state = {};
  const getters = {};
  const setters = {};

  for (const [key, val] of Object.entries(initialState)) {
    const [get, set] = createSignal(val);
    getters[key] = get;
    setters[key] = set;
  }

  const proxy = new Proxy(state, {
    get(_, prop) {
      if (getters[prop]) {
        return getters[prop]();
      }
      return undefined;
    },
    set(_, prop, value) {
      if (setters[prop]) {
        setters[prop](value);
        return true;
      }
      return false;
    }
  });

  return {
    state: proxy,
    effect: createEffect
  };
}

module.exports = { createStore };