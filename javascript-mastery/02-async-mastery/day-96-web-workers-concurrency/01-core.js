// simple wrapper to manage worker messaging with promises
function runWorkerTask(workerScript, payload) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(workerScript);
    
    worker.onmessage = (event) => {
      worker.terminate();
      resolve(event.data);
    };
    
    worker.onerror = (error) => {
      worker.terminate();
      reject(error);
    };
    
    // send initial payload to worker
    worker.postMessage(payload);
  });
}

export { runWorkerTask };