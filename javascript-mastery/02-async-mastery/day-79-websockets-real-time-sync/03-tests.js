const assert = require('assert');
const RealTimeSyncManager = require('./01-core');

console.log('running websocket sync tests...');

const manager = new RealTimeSyncManager('ws://localhost:8080', { maxRetries: 2 });

assert.strictEqual(manager.retryCount, 0, 'initial retry count should be zero');
assert.strictEqual(typeof manager.connect, 'function', 'connect should be a function');
assert.strictEqual(typeof manager.send, 'function', 'send should be a function');

manager.on('custom_event', (data) => {
  assert.strictEqual(data.success, true);
});

manager.trigger('custom_event', { success: true });

console.log('all websocket sync tests passed successfully');