let globalScore = 100;
function playGame() {
let level = 1;
 globalScore = 50; 
console.log("Inside Game - Level:", level);
console.log("Inside Game - Score:", globalScore);
}
playGame();
console.log("Outside Game - Score:", globalScore);