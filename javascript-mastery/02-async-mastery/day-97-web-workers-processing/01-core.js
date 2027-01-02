function createWorkerDispatcher(workerScriptUrl) {
  const worker = new Worker(workerScriptUrl);
  const pendingRequests = new Map();
  let messageIdCounter = 1;

  worker.onmessage = (event) => {
    const { id, result, error } = event.data;
    const deferred = pendingRequests.get(id);
    
    if (!deferred) return;
    
    pendingRequests.delete(id);
    if (error) {
      deferred.reject(new Error(error));
    } else {
      deferred.resolve(result);
    }
  };

  function runTask(type, payload) {
    return new Promise((resolve, reject) => {
      const id = messageIdCounter++;
      pendingRequests.set(id, { resolve, reject });
      worker.postMessage({ id, type, payload });
    });
  }

  function terminate() {
    worker.terminate();
    pendingRequests.clear();
  }

  return { runTask, terminate };
}

export { createWorkerDispatcher };