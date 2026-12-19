const { createStateMachine } = require('./01-core');

function createDataFetcher() {
  const machine = createStateMachine({
    initial: 'idle',
    context: {
      data: null,
      error: null
    },
    states: {
      idle: {
        on: {
          FETCH: 'loading'
        }
      },
      loading: {
        entry: (ctx) => {
          ctx.error = null;
        },
        on: {
          SUCCESS: 'success',
          ERROR: 'failure'
        }
      },
      success: {
        entry: (ctx, payload) => {
          ctx.data = payload;
        },
        on: {
          FETCH: 'loading',
          RESET: 'idle'
        }
      },
      failure: {
        entry: (ctx, payload) => {
          ctx.error = payload;
        },
        on: {
          FETCH: 'loading',
          RESET: 'idle'
        }
      }
    }
  });

  async function loadData(fetchFunction) {
    machine.transition('FETCH');
    try {
      const result = await fetchFunction();
      machine.transition('SUCCESS', result);
    } catch (err) {
      machine.transition('ERROR', err.message);
    }
  }

  return {
    getState: machine.getState,
    getContext: machine.getContext,
    subscribe: machine.subscribe,
    loadData,
    reset: () => machine.transition('RESET')
  };
}

module.exports = { createDataFetcher };