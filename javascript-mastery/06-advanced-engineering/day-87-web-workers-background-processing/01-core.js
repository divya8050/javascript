// lightweight helper to spawn workers easily
function createBackgroundWorker(workerFunction) {
  const code = `
    self.onmessage = async function(e) {
      try {
        const result = await (${workerFunction.toString()})(e.data);
        postMessage({ success: true, data: result });
      } catch (err) {
        postMessage({ success: false, error: err.message });
      }
    };
  `;
  
  const blob = new Blob([code], { type: 'application/javascript' });
  const workerUrl = URL.createObjectURL(blob);
  return new Worker(workerUrl);
}

export { createBackgroundWorker };