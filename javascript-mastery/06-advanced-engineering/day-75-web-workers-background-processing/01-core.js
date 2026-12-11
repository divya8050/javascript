// worker thread logic for heavy calculations
self.onmessage = function(event) {
  const { type, payload } = event.data;
  
  if (type === 'COMPUTE_HEAVY') {
    let total = 0;
    // simulate heavy cpu bound loop
    for (let i = 0; i < payload.iterations; i++) {
      total += Math.sqrt(i) * payload.multiplier;
    }
    
    self.postMessage({ status: 'success', result: total });
  } else {
    self.postMessage({ status: 'error', message: 'unknown task type' });
  }
};