let bankBalance = 1000;
let years = 0;

while (bankBalance < 2000) {
  bankBalance = bankBalance + (bankBalance * 0.05);
  years++;
  console.log("It took " + years + " years to double the money.");


}

