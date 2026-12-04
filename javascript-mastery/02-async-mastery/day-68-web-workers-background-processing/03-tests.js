import assert from 'node:assert';
import { TaskWorker } from './01-core.js';

// mock worker environment test since actual Workers need browser/worker_threads in Node
console.log('running worker wrapper structure tests...');

const dummyWorkerScript = 'data:text/javascript,self.onmessage = e => self.postMessage({id: e.data.id, result: e.data.payload * 2})';

async function runTests() {
  try {
    const worker = new TaskWorker(dummyWorkerScript);
    const res = await worker.run(21);
    assert.strictEqual(res, 42, 'should double the payload via worker');
    worker.terminate();
    console.log('all worker wrapper tests passed successfully');
  } catch (err) {
    console.error('worker test failed:', err.message);
    process.exit(1);
  }
}

runTests();
