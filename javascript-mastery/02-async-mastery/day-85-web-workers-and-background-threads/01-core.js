// simple wrapper to manage worker lifecycle and promises
function runTaskInWorker(taskFunction, inputData) {
  return new Promise((resolve, reject) => {
    const code = `
      self.onmessage = async function(e) {
        try {
          const fn = ${taskFunction.toString()};
          const result = await fn(e.data);
          postMessage({ success: true, data: result });
        } catch (err) {
          postMessage({ success: false, error: err.message });
        }
      };
    `;

    const blob = new Blob([code], { type: 'application/javascript' });
    const workerUrl = URL.createObjectURL(blob);
    const worker = new Worker(workerUrl);

    worker.onmessage = (event) => {
      const { success, data, error } = event.data;
      if (success) {
        resolve(data);
      } else {
        reject(new Error(error));
      }
      worker.terminate();
      URL.revokeObjectURL(workerUrl);
    };

    worker.onerror = (err) => {
      reject(err);
      worker.terminate();
      URL.revokeObjectURL(workerUrl);
    };

    worker.postMessage(inputData);
  });
}

module.exports = { runTaskInWorker };