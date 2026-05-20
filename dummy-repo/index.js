function greet(name = "world") {
  return `Hello, ${name}!`;
}

console.log(greet());

module.exports = { greet };
