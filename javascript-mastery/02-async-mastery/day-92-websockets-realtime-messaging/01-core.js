const EventEmitter = require('events');

class SocketClient extends EventEmitter {
  constructor(url) {
    super();
    this.url = url;
    this.isConnected = false;
    this.reconnectAttempts = 0;
    this.maxReconnects = 5;
  }

  connect() {
    // simulate socket open
    this.isConnected = true;
    this.emit('open');
    this.reconnectAttempts = 0;
  }

  send(data) {
    if (!this.isConnected) {
      throw new Error('socket is not connected');
    }
    // mock sending payload
    this.emit('message', { type: 'echo', payload: data });
  }

  disconnect() {
    this.isConnected = false;
    this.emit('close');
  }
}

module.exports = SocketClient;
