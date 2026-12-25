const processLargeDataset = (function() {
  const workerCode = `
    self.onmessage = function(e) {
      const items = e.data;
      const results = items.map(item => {
        let sum = 0;
        for (let i = 0; i < 1000000; i++) {
          sum += item;
        }
        return sum;
      });
      postMessage(results);
    };
  `;

  const blob = new Blob([workerCode], { type: 'application/javascript' });
  const workerUrl = URL.createObjectURL(blob);

  return function(dataChunk) {
    return new Promise((resolve, reject) => {
      const worker = new Worker(workerUrl);
      worker.onmessage = (evt) => {
        resolve(evt.data);
        worker.terminate();
      };
      worker.onerror = (err) => {
        reject(err);
        worker.terminate();
      };
      worker.postMessage(dataChunk);
    });
  };
})();