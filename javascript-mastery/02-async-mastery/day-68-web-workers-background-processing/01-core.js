class TaskWorker {
  constructor(workerScriptPath) {
    this.worker = new Worker(workerScriptPath);
    this.callbacks = new Map();
    this.nextId = 1;

    this.worker.onmessage = (event) => {
      const { id, result, error } = event.data;
      const callback = this.callbacks.get(id);
      
      if (callback) {
        this.callbacks.delete(id);
        if (error) {
          callback.reject(new Error(error));
        } else {
          callback.resolve(result);
        }
      }
    };
  }

  run(payload) {
    return new Promise((resolve, reject) => {
      const id = this.nextId++;
      this.callbacks.set(id, { resolve, reject });
      this.worker.postMessage({ id, payload });
    });
  }

  terminate() {
    this.worker.terminate();
    this.callbacks.clear();
  }
}

export { TaskWorker };
