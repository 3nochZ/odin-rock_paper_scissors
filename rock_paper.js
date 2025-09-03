// console.log("Hello!")

function getComputerChoice () {
    let choice = Math.floor(Math.random() * 100);

    if (choice >= 66) return "Rock";
    else if (choice >= 33) return "Paper";
    else return "Scissors";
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

    let div = document.createElement('div');
    let body = document.querySelector('body');
    
    const rock = document.createElement('button');
    const paper = document.createElement('button');
    const scissors = document.createElement('button');

    body.appendChild(div);
    div.append(rock, paper, scissors);
    // console.log(div);

    const btns = [...document.querySelectorAll('button')];
    // console.log(btns);

    let arr = ['rock', 'paper', 'scissors']
    
    btns.forEach( (btn, i) => {
        btn.textContent = arr[i];
        btn.style.padding = "10px";
        btn.style.margin = "10px";
        // addEventListener("click", (event) => {
        //     console.log(arr[i])
        // })
        btn.classList.add(`${arr[i]}`);
        // console.log(btn.getAttribute("class"));
        }
    )

    const scoreDiv = document.createElement('div'); 
    div.append(scoreDiv);

    const scoreHuman = document.createElement('h3'); 
    const scoreComp = document.createElement('h3');

    scoreDiv.append(scoreHuman, scoreComp);

    let count = 0;
    div.addEventListener('click', (event) => {
        let target = event.target;

        switch(true) {
            case target.classList.contains('rock'):
                console.log('Rock clicked!');
                humanChoice = 'rock'
                break;
            case target.classList.contains('paper'):
                console.log('Paper clicked!');
                humanChoice = 'paper'
                break;
            case target.classList.contains('scissors'):
                console.log('Scissors clicked!');
                humanChoice = 'scissors'
                break;
            default:
                console.log('Unknown button!');
        }
        playRound(humanChoice, getComputerChoice());

        scoreHuman.textContent = `Your Score: ${humanScore}`;
        scoreComp.textContent = `Computer Score:${computerScore}`; 

        count++;
        
        if (count == 5) { //game runs 5 times before announcing winner and reseting
            announceWinner(humanScore, computerScore);
            [humanScore,  computerScore, count] = [0, 0, 0];
            scoreHuman.textContent = `Your Score: ${humanScore}`;
            scoreComp.textContent = `Computer Score:${computerScore}`; 
         }
    })

    const finalScore = document.createElement('h3');

    function announceWinner (humanScore, compScore) {

        humanScore > compScore ? finalScore.textContent = "Human won!" 
        : humanScore == compScore ? finalScore.textContent = "Tie" 
        : finalScore.textContent = "Comp won!";

        div.appendChild(finalScore);
    }
}

playGame();