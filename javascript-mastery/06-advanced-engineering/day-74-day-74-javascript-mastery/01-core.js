let activeEffect = null;

function createSignal(initialValue) {
  let value = initialValue;
  const subscribers = new Set();

  const read = () => {
    if (activeEffect) {
      subscribers.add(activeEffect);
    }
    return value;
  };

  const write = (newValue) => {
    if (value !== newValue) {
      value = newValue;
      subscribers.forEach(effect => effect());
    }
  };

  return [read, write];
}

function createEffect(effectFn) {
  const wrapper = () => {
    activeEffect = wrapper;
    try {
      effectFn();
    } finally {
      activeEffect = null;
    }
  };
  wrapper();
}

module.exports = { createSignal, createEffect };