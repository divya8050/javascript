class ChatFeedManager {
  constructor(client) {
    this.client = client;
    this.messages = [];
    this.activeRoom = null;
  }

  init() {
    this.client.on('chat_message', (msg) => {
      this.messages.push(msg);
      this.renderNewMessage(msg);
    });
  }

  joinRoom(roomName) {
    this.activeRoom = roomName;
    this.messages = [];
    this.client.send('join_room', { room: roomName });
  }

  postMessage(text) {
    if (!this.activeRoom) return;
    this.client.send('send_message', {
      room: this.activeRoom,
      content: text,
      timestamp: Date.now()
    });
  }

  renderNewMessage(msg) {
    // DOM update stub for chat UI
    console.log(`[${msg.user}]: ${msg.content}`);
  }
}