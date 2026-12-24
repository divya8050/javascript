function createWorkerTask(taskFunction) {
  const codeString = `
    self.onmessage = async function(event) {
      try {
        const result = await (${taskFunction.toString()})(event.data);
        self.postMessage({ success: true, data: result });
      } catch (err) {
        self.postMessage({ success: false, error: err.message });
      }
    };
  `;

  const blob = new Blob([codeString], { type: 'application/javascript' });
  const workerUrl = URL.createObjectURL(blob);
  const worker = new Worker(workerUrl);

  return {
    run(payload) {
      return new Promise((resolve, reject) => {
        worker.onmessage = (event) => {
          if (event.data.success) {
            resolve(event.data.data);
          } else {
            reject(new Error(event.data.error));
          }
        };
        worker.onerror = (err) => reject(err);
        worker.postMessage(payload);
      });
    },
    terminate() {
      worker.terminate();
      URL.revokeObjectURL(workerUrl);
    }
  };
}

export { createWorkerTask };