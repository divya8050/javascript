import { createWorkerTask } from './01-core.js';

const heavyNumberCruncher = createWorkerTask((numbers) => {
  // simulate heavy CPU work off the main thread
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += Math.sqrt(numbers[i]) * Math.sin(numbers[i]);
  }
  return { count: numbers.length, computedSum: sum };
});

const processLargeDataset = async (dataset) => {
  try {
    const result = await heavyNumberCruncher.run(dataset);
    heavyNumberCruncher.terminate();
    return result;
  } catch (err) {
    heavyNumberCruncher.terminate();
    throw err;
  }
};

export { processLargeDataset };