console.log("Hello!")

function getComputerChoice () {
    let choice = Math.floor(Math.random() * 100);

    if (choice >= 66) return "Rock";
    else if (choice >= 33) return "Paper";
    else return "Scissors";
}

function getHumanChoice () {
    let choice = prompt("Rock, Paper, Scissors?");
    return choice;
}
function playGame() {
    let humanScore = 0
    let computerScore = 0

    function playRound (humanChoice, computerChoice) {
        if (!computerChoice) {
            console.log("Invalid computer input!");
            return;
        } else if (!humanChoice) {
            console.log("Invalid human input");
            return;
        }

        humanChoice = humanChoice.toLowerCase();
        computerChoice = computerChoice.toLowerCase();

        if (humanChoice == computerChoice){ 
            console.log("Tie!")
        }
        
        else if (
            (humanChoice == "rock" && computerChoice == "scissors" ) ||
            (humanChoice == "scissors" && computerChoice == "paper") ||
            (humanChoice == "paper" && computerChoice == "rock")
        ) {
            console.log(`You win! ${humanChoice} beats ${computerChoice}`);
            humanScore++;
        }
        
        else {
            console.log (`You lose! ${computerChoice} beats ${humanChoice}`);
            computerScore++;
        }

    }
    for (let i = 0; i < 5; i++) {
        console.log(`Round ${i + 1}`)
        let humanChoice = getHumanChoice();
        if (!humanChoice || humanChoice.toLowerCase() === 'exit') {
            console.log("Thanks for playing!");
            break;
        }
        let computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
    }

    console.log("\nFinal Round")
    console.log(`Your Score: ${humanScore}`)
    console.log(`Computer Score: ${computerScore}`)

}

playGame();