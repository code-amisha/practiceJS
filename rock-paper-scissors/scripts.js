const choice = ["rock", "paper", "scissors"];
const player = document.getElementById("playerChoice");
const computer = document.getElementById("computerChoice");
const playerScoreDisplay = document.getElementById("playerScoreDisplay");
const computerScoreDisplay = document.getElementById("computerScoreDisplay");
let result = document.getElementById("result");

let playerScore = 0;
let computerScore = 0;

function playGame(playerChoice) {
    const computerChoice = choice[Math.floor(Math.random()*3)];
    let gameResult = "";

    if(playerChoice===computerChoice){
        gameResult = "IT'S A TIE";
    }else{
        switch(playerChoice){
            case "rock":
                gameResult = (computerChoice === "scissors")? "YOU WIN!" : "YOU LOSS";
                break;
            
            case "paper":
                gameResult = (computerChoice === "rock")? "YOU WIN!" : "YOU LOSS";
                break; 
                
            case "scissors":
                gameResult = (computerChoice === "paper")? "YOU WIN!" : "YOU LOSS";
                break;    
        }
    }
    
    player.textContent = `player : ${playerChoice}`;
    computer.textContent = `computer : ${computerChoice}`;
    result.textContent = gameResult;


    result.classList.remove("greentext", "redtext");

    switch(gameResult){
        case "YOU WIN!":
            result.classList.add("greentext");
            playerScore++;
            playerScoreDisplay.textContent = playerScore;
            break;

        case "YOU LOSS":
            result.classList.add("redtext");
            computerScore++;
            computerScoreDisplay.textContent = computerScore;
            break;    
    }
    

}
