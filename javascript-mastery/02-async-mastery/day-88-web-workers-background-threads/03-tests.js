import assert from 'node:assert';
import test from 'node:test';
import { createWorkerTask } from './01-core.js';
import { processHeavyDataInBackground } from './02-practical.js';

test('worker wrapper handles simple math successfully', async () => {
  const task = createWorkerTask(num => num * 2);
  const result = await task.run(21);
  assert.strictEqual(result, 42);
  task.terminate();
});

test('practical utility returns expected data structure', async () => {
  const payload = { iterations: 1000, multiplier: 1.5 };
  const res = await processHeavyDataInBackground(payload);
  assert.strictEqual(typeof res.computedTotal, 'number');
  assert.strictEqual(typeof res.processedAt, 'number');
});