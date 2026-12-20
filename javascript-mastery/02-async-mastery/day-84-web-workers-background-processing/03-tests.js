import assert from 'node:assert';
import { runBackgroundComputation } from './02-practical.js';

const runTests = async () => {
  console.log('running worker tests...');
  
  // testing numeric computation
  const input = [4, 9, 16, 25];
  const result = await runBackgroundComputation(input);
  
  // sqrt sum: 2 + 3 + 4 + 5 = 14
  assert.strictEqual(result, 14, 'should compute correct square root sum');
  
  console.log('all worker tests passed successfully');
};

runTests().catch(console.error);