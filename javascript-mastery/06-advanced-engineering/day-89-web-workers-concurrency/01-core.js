function createWorkerTask(workerScriptPath) {
  return function(taskData) {
    return new Promise((resolve, reject) => {
      const worker = new Worker(workerScriptPath);
      
      worker.onmessage = (event) => {
        resolve(event.data);
        worker.terminate();
      };
      
      worker.onerror = (error) => {
        reject(error);
        worker.terminate();
      };
      
      worker.postMessage(taskData);
    });
  };
}