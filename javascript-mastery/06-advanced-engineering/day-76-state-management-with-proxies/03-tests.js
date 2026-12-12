const assert = require('assert');
const { createUIStore } = require('./02-practical');

const store = createUIStore({ theme: 'light', count: 0 });
const changes = [];

store.subscribe(event => {
  changes.push(event);
});

store.state.count = 1;
store.state.theme = 'dark';
store.state.count = 1; // duplicate should not trigger listener

assert.strictEqual(changes.length, 2, 'Should only trigger on real changes');
assert.strictEqual(changes[0].prop, 'count');
assert.strictEqual(changes[0].newVal, 1);
assert.strictEqual(changes[1].prop, 'theme');
assert.strictEqual(changes[1].newVal, 'dark');

console.log('all proxy state tests passed successfully');