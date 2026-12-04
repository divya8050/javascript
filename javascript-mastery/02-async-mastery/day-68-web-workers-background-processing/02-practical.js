import { TaskWorker } from './01-core.js';

// inline worker code representation for heavy data processing
const workerCode = `
  self.onmessage = function(e) {
    const { id, payload } = e.data;
    try {
      // simulate heavy number crunching
      const numbers = payload.numbers;
      let sum = 0;
      for (let i = 0; i < numbers.length; i++) {
        sum += Math.sqrt(numbers[i]) * Math.random();
      }
      self.postMessage({ id, result: sum });
    } catch (err) {
      self.postMessage({ id, error: err.message });
    }
  };
`;

function createDataCruncher() {
  const blob = new Blob([workerCode], { type: 'application/javascript' });
  const workerUrl = URL.createObjectURL(blob);
  const worker = new TaskWorker(workerUrl);

  return {
    crunch: (numbers) => worker.run({ numbers }),
    destroy: () => {
      worker.terminate();
      URL.revokeObjectURL(workerUrl);
    }
  };
}

export { createDataCruncher };
