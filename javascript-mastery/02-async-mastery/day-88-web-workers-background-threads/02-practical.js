import { createWorkerTask } from './01-core.js';

const heavyMathTask = data => {
  let total = 0;
  for (let i = 0; i < data.iterations; i++) {
    total += Math.sqrt(i) * data.multiplier;
  }
  return { computedTotal: total, processedAt: Date.now() };
};

async function processHeavyDataInBackground(payload) {
  const workerTask = createWorkerTask(heavyMathTask);
  
  try {
    // offload heavy computations without blocking the UI main thread
    const result = await workerTask.run(payload);
    workerTask.terminate();
    return result;
  } catch (err) {
    workerTask.terminate();
    throw err;
  }
}

export { processHeavyDataInBackground };