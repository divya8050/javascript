const createWorkerTask = (taskFunction) => {
  const code = `
    self.onmessage = async (e) => {
      try {
        const result = (${taskFunction.toString()})(e.data);
        postMessage({ success: true, result });
      } catch (err) {
        postMessage({ success: false, error: err.message });
      }
    };
  `;
  
  const blob = new Blob([code], { type: 'application/javascript' });
  const workerUrl = URL.createObjectURL(blob);
  const worker = new Worker(workerUrl);

  return {
    run: (data) => {
      return new Promise((resolve, reject) => {
        worker.onmessage = (e) => {
          if (e.data.success) {
            resolve(e.data.result);
          } else {
            reject(new Error(e.data.error));
          }
        };
        worker.onerror = (err) => reject(err);
        worker.postMessage(data);
      });
    },
    terminate: () => {
      worker.terminate();
      URL.revokeObjectURL(workerUrl);
    }
  };
};

export { createWorkerTask };