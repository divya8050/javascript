function runHeavyTask(data) {
  return new Promise((resolve, reject) => {
    // fallback or mock worker logic for node environment practice
    if (typeof Worker === 'undefined') {
      try {
        const result = data.map(n => n * 2).reduce((a, b) => a + b, 0);
        resolve(result);
      } catch (err) {
        reject(err);
      }
      return;
    }

    const worker = new Worker('./worker.js');
    worker.postMessage(data);
    
    worker.onmessage = (event) => {
      resolve(event.data);
      worker.terminate();
    };
    
    worker.onerror = (error) => {
      reject(error);
      worker.terminate();
    };
  });
}

module.exports = { runHeavyTask };