const RealTimeSyncManager = require('./01-core');

class DocumentSyncClient extends RealTimeSyncManager {
  constructor(url, docId) {
    super(url);
    this.docId = docId;
    this.version = 0;
    this.subscribers = new Set();

    this.on('open', () => {
      this.send('join_document', { docId: this.docId });
    });

    this.on('doc_update', (payload) => {
      if (payload.version > this.version) {
        this.version = payload.version;
        this.notifySubscribers(payload.content);
      }
    });
  }

  pushChanges(newContent) {
    this.version++;
    this.send('edit_document', {
      docId: this.docId,
      content: newContent,
      version: this.version
    });
  }

  subscribe(callback) {
    this.subscribers.add(callback);
    return () => this.subscribers.delete(callback);
  }

  notifySubscribers(content) {
    for (const callback of this.subscribers) {
      callback(content);
    }
  }
}

module.exports = DocumentSyncClient;