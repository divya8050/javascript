import { createBackgroundWorker } from './01-core.js';

// heavy calculation running off the main thread
function runHeavyCruncher(numbers) {
  return new Promise((resolve, reject) => {
    const worker = createBackgroundWorker((data) => {
      // heavy loop simulation
      let sum = 0;
      for (let i = 0; i < data.length; i++) {
        sum += data[i] * Math.sqrt(data[i]);
      }
      return sum;
    });

    worker.onmessage = (event) => {
      worker.terminate();
      if (event.data.success) {
        resolve(event.data.data);
      } else {
        reject(new Error(event.data.error));
      }
    };

    worker.onerror = (err) => {
      worker.terminate();
      reject(err);
    };

    worker.postMessage(numbers);
  });
}

export { runHeavyCruncher };