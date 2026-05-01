const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question('How old are you? ', (ageInput) => {
  const age = Number(ageInput);

  if (age >= 18) {
    console.log("Welcome to the club!");
  } else {
    console.log("Sorry, you are too young to enter.");
  }

  readline.close();
});