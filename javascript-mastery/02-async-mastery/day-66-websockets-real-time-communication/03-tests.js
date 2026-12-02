const assert = require('assert');
const ReconnectingSocket = require('./01-core');

// mock global WebSocket for testing
global.WebSocket = class {
  constructor(url) {
    this.url = url;
    this.readyState = 1; // OPEN
    setTimeout(() => { if (this.onopen) this.onopen(); }, 10);
  }
  send(data) { this.lastSent = data; }
  close() { if (this.onclose) this.onclose(); }
};

const testSocket = () => {
  const socket = new ReconnectingSocket('ws://localhost:8080');
  
  socket.on('connected', () => {
    assert.strictEqual(socket.reconnectAttempts, 0);
    socket.send({ test: true });
    socket.disconnect();
    console.log('websocket tests passed successfully');
  });

  socket.connect();
};

testSocket();