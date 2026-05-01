const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question('What is your test score (0-100)? ', (scoreInput) => {
  const score = Number(scoreInput);  

  if (score > 100 || score<0) {
    console.log("invlid score");
  }

    else if (score >= 90) {
    console.log("Grade B");
  }

  else if (score >= 80) {
    console.log("Grade B");
  }
  else if (score >= 70) {
    console.log("Grade C");
  }
  else {
    console.log("Grade F");
  }

  readline.close();
});