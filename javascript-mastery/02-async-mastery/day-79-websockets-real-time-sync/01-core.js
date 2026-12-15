class RealTimeSyncManager {
  constructor(url, options = {}) {
    this.url = url;
    this.reconnectInterval = options.reconnectInterval || 3000;
    this.maxRetries = options.maxRetries || 5;
    this.retryCount = 0;
    this.socket = null;
    this.listeners = new Map();
    this.isManualClose = false;
  }

  connect() {
    this.isManualClose = false;
    this.socket = new WebSocket(this.url);

    this.socket.onopen = () => {
      this.retryCount = 0;
      this.trigger('open');
    };

    this.socket.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        this.trigger(data.type, data.payload);
      } catch (err) {
        this.trigger('error', new Error('Failed to parse incoming WS message'));
      }
    };

    this.socket.onclose = () => {
      if (!this.isManualClose) {
        this.handleReconnect();
      }
    };

    this.socket.onerror = (error) => {
      this.trigger('error', error);
    };
  }

  handleReconnect() {
    if (this.retryCount < this.maxRetries) {
      this.retryCount++;
      setTimeout(() => this.connect(), this.reconnectInterval);
    } else {
      this.trigger('max_retries_reached');
    }
  }

  send(type, payload) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify({ type, payload }));
    } else {
      console.warn('Socket not open. Message dropped.');
    }
  }

  on(eventType, callback) {
    if (!this.listeners.has(eventType)) {
      this.listeners.set(eventType, []);
    }
    this.listeners.get(eventType).push(callback);
  }

  trigger(eventType, data) {
    const callbacks = this.listeners.get(eventType) ||;
    callbacks.forEach(cb => cb(data));
  }

  disconnect() {
    this.isManualClose = true;
    if (this.socket) {
      this.socket.close();
    }
  }
}

module.exports = RealTimeSyncManager;