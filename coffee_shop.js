const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question('What size coffee do you want? (Small, Medium,Large): ', (sizeInput) => {
  const size = Number(sizeInput);
  



switch (size) {
  case 'small':
    console.log("That will be $2.50");
    break;
  case 'medium':
    console.log("That will be $3.50");
    break;
  case 'large':
    console.log("That will be $4.50");
    break;
  default:
    console.log("Invalid size. Please enter Small, Medium, or Large.");
}})

