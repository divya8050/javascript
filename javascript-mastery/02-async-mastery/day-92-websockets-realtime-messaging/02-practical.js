const SocketClient = require('./01-core');

class ChatClient {
  constructor(url) {
    this.client = new SocketClient(url);
    this.rooms = new Set();

    this.client.on('message', (msg) => {
      this.handleIncoming(msg);
    });
  }

  start() {
    this.client.connect();
  }

  joinRoom(roomName) {
    this.rooms.add(roomName);
    this.client.send({ action: 'join', room: roomName });
  }

  sendMessage(roomName, text) {
    if (!this.rooms.has(roomName)) {
      throw new Error('must join room before sending messages');
    }
    this.client.send({ action: 'message', room: roomName, text });
  }

  handleIncoming(msg) {
    // handle server broadcast
    console.log('received:', msg);
  }

  stop() {
    this.client.disconnect();
  }
}

module.exports = ChatClient;
