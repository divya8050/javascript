const RealtimeClient = require('./01-core');

class ChatSessionManager {
  constructor(serverUrl, username) {
    this.client = new RealtimeClient(serverUrl);
    this.username = username;
    this.messageHistory =;
    this.status = 'disconnected';
  }

  startSession(onMessageCallback) {
    this.client.on('open', () => {
      this.status = 'connected';
      this.client.send({ type: 'join', user: this.username });
    });

    this.client.on('message', (packet) => {
      this.messageHistory.push(packet);
      if (onMessageCallback) onMessageCallback(packet);
    });

    this.client.on('close', () => {
      this.status = 'disconnected';
    });

    this.client.connect();
  }

  postMessage(text) {
    const messagePacket = {
      user: this.username,
      text,
      timestamp: Date.now()
    };
    return this.client.send(messagePacket);
  }

  getHistory() {
    return this.messageHistory;
  }

  disconnect() {
    if (this.client.socket) {
      this.client.socket.close();
    }
  }
}

module.exports = ChatSessionManager;