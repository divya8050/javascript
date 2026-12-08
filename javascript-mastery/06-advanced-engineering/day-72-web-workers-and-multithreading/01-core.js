// simple worker wrapper for heavy calculations
function runTaskInWorker(taskData) {
  return new Promise((resolve, reject) => {
    const workerCode = `
      self.onmessage = function(e) {
        const result = e.data * 2;
        postMessage(result);
      };
    `;
    
    const blob = new Blob([workerCode], { type: 'application/javascript' });
    const workerUrl = URL.createObjectURL(blob);
    const worker = new Worker(workerUrl);
    
    worker.onmessage = (event) => {
      resolve(event.data);
      worker.terminate();
      URL.revokeObjectURL(workerUrl);
    };
    
    worker.onerror = (err) => {
      reject(err);
      worker.terminate();
      URL.revokeObjectURL(workerUrl);
    };
    
    worker.postMessage(taskData);
  });
}

module.exports = { runTaskInWorker };