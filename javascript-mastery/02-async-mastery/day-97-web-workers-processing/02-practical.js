import { createWorkerDispatcher } from './01-core.js';

function setupBackgroundProcessor() {
  // Inline worker blob for standalone execution demo
  const workerCode = `
    self.onmessage = function(e) {
      const { id, type, payload } = e.data;
      try {
        if (type === 'COMPUTE_HEAVY') {
          // Simulate heavy computation
          let total = 0;
          for (let i = 0; i < payload.limit; i++) {
            total += i;
          }
          self.postMessage({ id, result: total });
        } else {
          throw new Error('Unknown task type');
        }
      } catch (err) {
        self.postMessage({ id, error: err.message });
      }
    };
  `;

  const blob = new Blob([workerCode], { type: 'application/javascript' });
  const workerUrl = URL.createObjectURL(blob);
  const dispatcher = createWorkerDispatcher(workerUrl);

  return {
    computeSum: (limit) => dispatcher.runTask('COMPUTE_HEAVY', { limit }),
    shutdown: () => {
      dispatcher.terminate();
      URL.revokeObjectURL(workerUrl);
    }
  };
}

export { setupBackgroundProcessor };