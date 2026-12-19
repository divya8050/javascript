function createStateMachine(config) {
  let currentState = config.initial;
  const context = config.context || {};
  const listeners = new Set();

  function getState() {
    return currentState;
  }

  function getContext() {
    return { ...context };
  }

  function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  function transition(event, payload) {
    const stateConfig = config.states[currentState];
    if (!stateConfig || !stateConfig.on) {
      return false;
    }

    const nextStateName = stateConfig.on[event];
    if (!nextStateName) {
      return false;
    }

    const nextStateConfig = config.states[nextStateName];
    if (nextStateConfig && typeof nextStateConfig.entry === 'function') {
      nextStateConfig.entry(context, payload);
    }

    currentState = nextStateName;
    
    // notify all subscribers of state change
    listeners.forEach(fn => fn(currentState, context));
    return true;
  }

  return {
    getState,
    getContext,
    subscribe,
    transition
  };
}

module.exports = { createStateMachine };