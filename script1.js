let choices = ["stone", "paper", "scissor"]

do {
    let computer = Math.floor(Math.random()* 3);

    let user = prompt(
        "Enter number:\n0 = stone\n1 = paper\n2 = scissor"
    );
    if (user === null) break;
    
    if (user < 0 || user > 2){
    alert("Invalid input");
    continue;
}

if (user == computer) {
    alert("Tie!\nBoth choose" + choices[user]);
}else if (
  (user == 0 && computer == 2) ||  
  (user == 1 && computer == 0) ||  
  (user == 2 && computer == 1)  
){
  alert("you Win\ncomputer choose " + choices[computer]);
} else  {
    alert("computer Wins\ncomputer choose " + choices[computer]);
}
} while (confirm("play again?"));

alert("Thanks for playing");