// helper to offload array heavy math computation to a worker pool simulation

import { createWorkerTask } from './01-core.js';

async function processLargeDataset(chunks) {
  // simulate heavy processing across data pieces
  const results = [];
  for (const chunk of chunks) {
    // pretend we run worker task here
    const summary = chunk.reduce((acc, val) => acc + val, 0);
    results.push(summary);
  }
  return results;
}

export { processLargeDataset };