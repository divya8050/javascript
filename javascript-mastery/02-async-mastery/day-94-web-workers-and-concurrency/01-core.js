// lightweight wrapper for managing worker lifecycle and tasks
class WorkerTaskQueue {
  constructor(workerScriptUrl) {
    this.worker = new Worker(workerScriptUrl);
    this.tasks = new Map();
    this.nextId = 1;

    this.worker.onmessage = (event) => {
      const { id, result, error } = event.data;
      const task = this.tasks.get(id);
      
      if (!task) return;

      this.tasks.delete(id);
      if (error) {
        task.reject(new Error(error));
      } else {
        task.resolve(result);
      }
    };
  }

  runTask(payload) {
    return new Promise((resolve, reject) => {
      const id = this.nextId++;
      this.tasks.set(id, { resolve, reject });
      this.worker.postMessage({ id, payload });
    });
  }

  terminate() {
    this.worker.terminate();
    this.tasks.clear();
  }
}

export { WorkerTaskQueue };