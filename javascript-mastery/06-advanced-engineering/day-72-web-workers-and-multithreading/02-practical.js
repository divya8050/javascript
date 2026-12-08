// process large arrays concurrently using simulated worker batches
async function processBatch(items) {
  const chunkSize = 100;
  const results = [];
  
  for (let i = 0; i < items.length; i += chunkSize) {
    const chunk = items.slice(i, i + chunkSize);
    // simulating background processing on chunk
    const processed = chunk.map(val => val * val);
    results.push(...processed);
  }
  
  return results;
}

module.exports = { processBatch };