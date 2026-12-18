function createWorkerTask(workerScriptUrl) {
  const worker = new Worker(workerScriptUrl);

  return function run(payload) {
    return new Promise((resolve, reject) => {
      worker.onmessage = (event) => {
        resolve(event.data);
      };

      worker.onerror = (error) => {
        reject(error);
      };

      worker.postMessage(payload);
    });
  };
}

export { createWorkerTask };