const assert = require('assert');
const { computePrimeFactors } = require('./02-practical');

async function runTests() {
  console.log('running worker background tests...');

  try {
    const result = await computePrimeFactors(84);
    assert.strictEqual(result.number, 84);
    assert.deepStrictEqual(result.factors, [2, 2, 3, 7]);
    console.log('prime factors background worker test passed');
  } catch (err) {
    console.error('test failed:', err.message);
    process.exit(1);
  }
}

runTests();