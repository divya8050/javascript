const assert = require('assert');
const ReconnectingWebSocket = require('./01-core');

function runTests() {
  console.log('Running WebSocket wrapper tests...');

  const mockUrl = 'ws://localhost:8080';
  const socket = new ReconnectingWebSocket(mockUrl, { maxRetries: 2, retryDelay: 100 });

  // Test listener registration and emission
  let openFired = false;
  socket.on('open', () => {
    openFired = true;
  });

  socket.emit('open', {});
  assert.strictEqual(openFired, true, 'Event emitter should trigger open listener');

  // Test message handling with JSON stringification
  let receivedMessage = null;
  socket.on('message', (msg) => {
    receivedMessage = msg;
  });

  // Simulate raw event object
  const mockEvent = { data: JSON.stringify({ text: 'hello world' }) };
  socket.ws = { readyState: 1, send: () => {} };
  
  // Trigger internal onmessage manually for test
  socket.ws.onmessage(mockEvent);
  
  assert.deepStrictEqual(receivedMessage, { text: 'hello world' }, 'Should parse incoming json messages');

  socket.close();
  assert.strictEqual(socket.isIntentionalClose, true, 'Close method should flag intentional disconnect');

  console.log('All WebSocket tests passed successfully!');
}

runTests();
