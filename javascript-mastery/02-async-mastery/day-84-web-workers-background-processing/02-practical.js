import { createWorkerTask } from './01-core.js';

const runBackgroundComputation = async (numbers) => {
  // simulating heavy number processing off the main thread
  const inlineWorkerCode = `
    self.onmessage = function(e) {
      const data = e.data;
      const result = data.reduce((acc, num) => acc + Math.sqrt(num), 0);
      postMessage(result);
    };
  `;
  
  const blob = new Blob([inlineWorkerCode], { type: 'application/javascript' });
  const workerUrl = URL.createObjectURL(blob);
  
  const compute = createWorkerTask(workerUrl);
  const output = await compute(numbers);
  
  URL.revokeObjectURL(workerUrl);
  return output;
};

export { runBackgroundComputation };