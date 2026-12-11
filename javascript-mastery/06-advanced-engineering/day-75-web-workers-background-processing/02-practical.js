// manages offloading tasks to avoid main thread blocking
class BackgroundTaskManager {
  constructor(workerScriptPath) {
    this.workerPath = workerScriptPath;
    this.activeWorkers = [];
  }

  runTask(taskType, payload) {
    return new Promise((resolve, reject) => {
      // fallback for non-browser or direct worker simulation
      if (typeof Worker === 'undefined') {
        reject(new Error('Web Workers not available in this environment'));
        return;
      }

      const worker = new Worker(this.workerPath);
      
      worker.onmessage = (event) => {
        worker.terminate();
        resolve(event.data.result);
      };

      worker.onerror = (error) => {
        worker.terminate();
        reject(error);
      };

      worker.postMessage({ type: taskType, payload });
    });
  }
}

module.exports = BackgroundTaskManager;