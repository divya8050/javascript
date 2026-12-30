// background processor for crunching large datasets without blocking main thread
import { WorkerTaskQueue } from './01-core.js';

const createBlobWorker = () => {
  const workerCode = `
    self.onmessage = function(e) {
      const { id, payload } = e.data;
      try {
        // simulate heavy computation like sorting or filtering huge arrays
        const result = payload.map(num => num * 2).sort((a, b) => a - b);
        self.postMessage({ id, result });
      } catch (err) {
        self.postMessage({ id, error: err.message });
      }
    };
  `;
  const blob = new Blob([workerCode], { type: 'application/javascript' });
  return URL.createObjectURL(blob);
};

class BackgroundDataProcessor {
  constructor() {
    const url = createBlobWorker();
    this.queue = new WorkerTaskQueue(url);
    URL.revokeObjectURL(url);
  }

  async processNumbers(numbers) {
    return await this.queue.runTask(numbers);
  }

  destroy() {
    this.queue.terminate();
  }
}

export { BackgroundDataProcessor };