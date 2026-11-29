// Day 63 of JavaScript mastery: Tests for Closures
// Date: 2026-11-29

const assert = require('assert');

// Assuming functions/modules from 01-core.js and 02-practical.js are available
// in the global scope or imported for testing purposes.
// In a real project, you'd use 'require' or 'import' statements.

// Test functions from 01-core.js
function testCreateCounter() {
  console.log('\n--- Testing createCounter ---');
  const counter1 = createCounter();
  const counter2 = createCounter();

  assert.strictEqual(counter1(), 1, 'Counter 1 should start at 1');
  assert.strictEqual(counter1(), 2, 'Counter 1 should increment');
  assert.strictEqual(counter2(), 1, 'Counter 2 should be independent');
  assert.strictEqual(counter1(), 3, 'Counter 1 should continue incrementing');
  assert.strictEqual(counter2(), 2, 'Counter 2 should continue incrementing');

  console.log('createCounter tests passed!');
}

function testCreateGreeter() {
  console.log('\n--- Testing createGreeter ---');
  const sayHello = createGreeter('Hello');
  const sayHi = createGreeter('Hi');
  const sayBonjour = createGreeter('Bonjour');

  assert.strictEqual(sayHello('Alice'), 'Hello, Alice!', 'sayHello should greet Alice');
  assert.strictEqual(sayHi('Bob'), 'Hi, Bob!', 'sayHi should greet Bob');
  assert.strictEqual(sayBonjour('Marie'), 'Bonjour, Marie!', 'sayBonjour should greet Marie');

  console.log('createGreeter tests passed!');
}

// Test modules from 02-practical.js
function testUserProfileModule() {
  console.log('\n--- Testing userProfileModule ---');
  // Reset module state for consistent testing
  userProfileModule.setProfile('Guest', 'guest@example.com');

  assert.strictEqual(userProfileModule.getProfileSummary(), 'User: Guest <guest@example.com>', 'Initial profile summary should be Guest');

  userProfileModule.setProfile('John Doe', 'john.doe@example.com');
  assert.strictEqual(userProfileModule.getProfileSummary(), 'User: John Doe <john.doe@example.com>', 'Profile summary should update');
  assert.strictEqual(userProfileModule.getFullDetails(), 'Full profile details: Username: John Doe, Email: john.doe@example.com', 'Full details should show updated info');

  // Verify privacy: attempt to access private variables (should be undefined)
  assert.strictEqual(typeof userProfileModule._userName, 'undefined', 'Private variable _userName should not be accessible');
  assert.strictEqual(typeof userProfileModule._displayPrivateInfo, 'undefined', 'Private function _displayPrivateInfo should not be accessible');

  console.log('userProfileModule tests passed!');
}

function testLoggerModule() {
  console.log('\n--- Testing loggerModule ---');
  logger.clearHistory(); // Ensure a clean slate for the test

  logger.log('First message');
  const history1 = logger.getHistory();
  assert.strictEqual(history1.length, 1, 'History should have 1 entry');
  assert.ok(history1[0].includes('First message'), 'First message should be in history');

  logger.log('Second message');
  const history2 = logger.getHistory();
  assert.strictEqual(history2.length, 2, 'History should have 2 entries');
  assert.ok(history2[1].includes('Second message'), 'Second message should be in history');

  // Test immutability: modifying the returned array should not affect internal state
  history2.push('External modification');
  assert.strictEqual(logger.getHistory().length, 2, 'External modification should not affect internal history');

  logger.clearHistory();
  assert.strictEqual(logger.getHistory().length, 0, 'History should be cleared after clearHistory');

  console.log('loggerModule tests passed!');
}

// Run all tests
try {
  testCreateCounter();
  testCreateGreeter();
  testUserProfileModule();
  testLoggerModule();
  console.log('\nAll tests passed successfully!');
} catch (error) {
  console.error('\nTests failed:', error.message);
  process.exit(1);
}
