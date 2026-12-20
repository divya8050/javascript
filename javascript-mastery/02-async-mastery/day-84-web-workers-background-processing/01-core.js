const createWorkerTask = (workerScriptUrl) => {
  return (inputData) => {
    return new Promise((resolve, reject) => {
      const worker = new Worker(workerScriptUrl);
      
      worker.onmessage = (event) => {
        resolve(event.data);
        worker.terminate();
      };
      
      worker.onerror = (error) => {
        reject(new Error(error.message));
        worker.terminate();
      };
      
      // send payload to background thread
      worker.postMessage(inputData);
    });
  };
};

export { createWorkerTask };