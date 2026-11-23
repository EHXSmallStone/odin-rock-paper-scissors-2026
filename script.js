function getComputerChoice() {
    let randomNumber = Math.floor(Math.random() * 100 + 1);

    if (randomNumber <= 33) {
        return "rock";
    } else if (randomNumber > 33 && randomNumber <= 66) {
        return "paper";
    } else if (randomNumber > 66) {
        return "scissors";
    }
}

function getHumanChoice() {
    return prompt("Type here what you want to play: rock, paper, or scissors.");
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();

    console.log(`${humanChoice.toUpperCase()} vs ${computerChoice.toUpperCase()}`);

    if (humanChoice === "rock" && computerChoice === "rock"
    || humanChoice === "paper" && computerChoice === "paper"
    || humanChoice === "scissors" && computerChoice === "scissors") {
        console.log(`It's a tie!`);
    } else if (humanChoice === "rock" && computerChoice === "scissors") {
        console.log(`You win! Rock beats Scissors`);
        ++humanScore;
    } else if (humanChoice === "paper" && computerChoice === "rock") {
        console.log(`You win! Paper beats Rock`);
        ++humanScore;
    } else if (humanChoice === "scissors" && computerChoice === "paper") {
        console.log(`You win! Scissors beats Paper`);
        ++humanScore;
    } else if (humanChoice === "rock" && computerChoice === "paper") {
        console.log(`You lose! Paper beats Rock`);
        ++computerScore;
    } else if (humanChoice === "paper" && computerChoice === "scissors") {
        console.log(`You lose! Scissors beats Paper`);
        ++computerScore;
    } else if (humanChoice === "scissors" && computerChoice === "rock") {
        console.log(`You lose! Rock beats Scissors`);
        ++computerScore;
    }

    console.log(`Your Score: ${humanScore}`);
    console.log(`Computer Score: ${computerScore}`);
}

playRound(getHumanChoice(), getComputerChoice());