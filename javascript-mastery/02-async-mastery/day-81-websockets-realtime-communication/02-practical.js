const ReconnectingWebSocket = require('./01-core');

class ChatRoomManager {
  constructor(serverUrl, roomName, username) {
    this.serverUrl = serverUrl;
    this.roomName = roomName;
    this.username = username;
    this.client = null;
    this.messageHistory = [];
  }

  join() {
    const url = `${this.serverUrl}?room=${encodeURIComponent(this.roomName)}&user=${encodeURIComponent(this.username)}`;
    this.client = new ReconnectingWebSocket(url);

    this.client.on('open', () => {
      console.log(`Connected to room: ${this.roomName}`);
      this.client.send({ type: 'join', user: this.username });
    });

    this.client.on('message', (data) => {
      this.messageHistory.push(data);
      this.handleIncomingMessage(data);
    });

    this.client.on('close', () => {
      console.log('Disconnected from chat room');
    });

    this.client.on('max_retries_reached', () => {
      console.error('Could not reconnect to chat server.');
    });
  }

  handleIncomingMessage(data) {
    if (typeof data === 'object' && data.user && data.text) {
      console.log(`[${data.user}]: ${data.text}`);
    } else {
      console.log('[System]:', data);
    }
  }

  sendMessage(text) {
    const payload = {
      type: 'chat',
      user: this.username,
      text,
      timestamp: Date.now()
    };
    return this.client.send(payload);
  }

  leave() {
    if (this.client) {
      this.client.send({ type: 'leave', user: this.username });
      this.client.close();
    }
  }
}

module.exports = ChatRoomManager;
