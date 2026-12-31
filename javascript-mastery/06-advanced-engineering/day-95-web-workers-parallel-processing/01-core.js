// simple wrapper around web workers for promise-based message passing

function createWorkerTask(workerScriptUrl) {
  const worker = new Worker(workerScriptUrl);

  return function runTask(payload) {
    return new Promise((resolve, reject) => {
      const handleMessage = (event) => {
        cleanup();
        resolve(event.data);
      };

      const handleError = (error) => {
        cleanup();
        reject(error);
      };

      const cleanup = () => {
        worker.removeEventListener('message', handleMessage);
        worker.removeEventListener('error', handleError);
      };

      worker.addEventListener('message', handleMessage);
      worker.addEventListener('error', handleError);

      worker.postMessage(payload);
    });
  };
}

export { createWorkerTask };