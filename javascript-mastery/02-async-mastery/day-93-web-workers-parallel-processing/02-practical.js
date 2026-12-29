const { runHeavyTask } = require('./01-core');

async function processLargeDataset(chunks) {
  console.log('starting parallel batch processing...');
  
  try {
    const promises = chunks.map(chunk => runHeavyTask(chunk));
    const results = await Promise.all(promises);
    
    const totalSum = results.reduce((acc, val) => acc + val, 0);
    return { success: true, totalSum, processedChunks: chunks.length };
  } catch (err) {
    console.error('batch processing failed:', err.message);
    return { success: false, error: err.message };
  }
}

module.exports = { processLargeDataset };