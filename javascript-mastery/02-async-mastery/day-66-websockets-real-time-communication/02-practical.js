const ReconnectingSocket = require('./01-core');

class LiveChatManager {
  constructor(roomUrl) {
    this.client = new ReconnectingSocket(roomUrl);
    this.subscribers = [];
  }

  init() {
    this.client.on('message', (msg) => {
      this.subscribers.forEach(cb => cb(msg));
    });
    this.client.connect();
  }

  onMessage(callback) {
    this.subscribers.push(callback);
  }

  postMessage(user, text) {
    this.client.send({ type: 'CHAT', user, text, timestamp: Date.now() });
  }

  shutdown() {
    this.client.disconnect();
  }
}

module.exports = LiveChatManager;