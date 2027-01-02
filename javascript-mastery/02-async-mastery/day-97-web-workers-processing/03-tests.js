import assert from 'node:assert';
import { setupBackgroundProcessor } from './02-practical.js';

async function runTests() {
  const processor = setupBackgroundProcessor();

  try {
    const result = await processor.computeSum(1000);
    assert.strictEqual(result, 499500, 'Sum of numbers up to 1000 should match expected formula');
    console.log('All worker tests passed successfully!');
  } finally {
    processor.shutdown();
  }
}

runTests().catch((err) => {
  console.error('Worker tests failed:', err);
  process.exit(1);
});