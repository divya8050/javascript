const assert = require('assert');
const ChatSessionManager = require('./02-practical');

// mock global WebSocket for local testing since we don't have a live server
global.WebSocket = class MockWebSocket {
  constructor(url) {
    this.url = url;
    this.readyState = 1; // OPEN
    setTimeout(() => {
      if (this.onopen) this.onopen();
    }, 10);
  }

  send(data) {
    this.sentData = data;
  }

  close() {
    this.readyState = 3; // CLOSED
    if (this.onclose) this.onclose();
  }
};

const runTests = () => {
  const chat = new ChatSessionManager('ws://localhost:8080', 'alice');
  
  chat.startSession((packet) => {
    console.log('Received:', packet);
  });

  assert.strictEqual(chat.username, 'alice');
  assert.strictEqual(chat.status, 'disconnected');

  // wait for async open event
  setTimeout(() => {
    assert.strictEqual(chat.status, 'connected');
    
    const sent = chat.postMessage('hello world');
    assert.strictEqual(sent, true);
    
    const history = chat.getHistory();
    assert.deepStrictEqual(history, );

    chat.disconnect();
    assert.strictEqual(chat.status, 'disconnected');

    console.log('All chat manager tests passed successfully!');
  }, 50);
};

runTests();