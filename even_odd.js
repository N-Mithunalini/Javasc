const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question('Enter a number: ', (numInput) => {
  const num = Number(numInput);
  let number = 7; 

let result = (number % 2 === 0) ? "Even" : "Odd";

console.log(result);})