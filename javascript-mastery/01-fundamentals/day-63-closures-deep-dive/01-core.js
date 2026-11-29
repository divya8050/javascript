// Day 63 of JavaScript mastery: Closures
// Date: 2026-11-29

// A basic closure: function returning another function
function createCounter() {
  let count = 0; // 'count' is in the outer lexical environment

  // The inner function 'closes over' the 'count' variable
  return function() {
    count++;
    return count;
  };
}

// Another example: a function factory for custom greeters
function createGreeter(greeting) {
  // 'greeting' is captured by the inner function's closure
  return function(name) {
    return `${greeting}, ${name}!`;
  };
}

// Demonstrating independent instances of closures
const counter1 = createCounter();
const counter2 = createCounter();

console.log('Counter 1 (first call):', counter1()); // 1
console.log('Counter 1 (second call):', counter1()); // 2
console.log('Counter 2 (first call):', counter2()); // 1 (independent state)
console.log('Counter 1 (third call):', counter1()); // 3

const sayHello = createGreeter('Hello');
const sayHi = createGreeter('Hi');

console.log('Greeter saying hello:', sayHello('Alice')); // Hello, Alice!
console.log('Greeter saying hi:', sayHi('Bob'));       // Hi, Bob!
