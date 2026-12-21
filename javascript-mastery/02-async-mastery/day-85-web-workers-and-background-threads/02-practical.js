const { runTaskInWorker } = require('./01-core');

// heavy calculation running off the main thread
async function computePrimeFactors(number) {
  const heavyMathTask = async (n) => {
    const factors = [];
    let divisor = 2;
    let current = n;

    while (current >= 2) {
      if (current % divisor === 0) {
        factors.push(divisor);
        current = current / divisor;
      } else {
        divisor++;
      }
    }
    return { number: n, factors };
  };

  return runTaskInWorker(heavyMathTask, number);
}

module.exports = { computePrimeFactors };