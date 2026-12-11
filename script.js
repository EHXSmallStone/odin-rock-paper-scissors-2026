const buttons = document.querySelectorAll('button.choice');
const confrontation = document.querySelector('#confrontation');
const result = document.querySelector('#result');
const gameResult = document.querySelector('#game-result');
const score = document.querySelector('#score');

buttons.forEach(button => {
    button.addEventListener('click', e => {
        playRound(e.target.id, getComputerChoice());
    });
});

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

function playRound(humanChoice, computerChoice) {
    confrontation.textContent = `${humanChoice.toUpperCase()} vs ${computerChoice.toUpperCase()}`;

    if (humanChoice === "rock" && computerChoice === "rock"
    || humanChoice === "paper" && computerChoice === "paper"
    || humanChoice === "scissors" && computerChoice === "scissors") {
        result.textContent = "It's a tie!";
    } else if (humanChoice === "rock" && computerChoice === "scissors") {
        result.textContent = "You win! Rock beats Scissors";
        ++humanScore;
    } else if (humanChoice === "paper" && computerChoice === "rock") {
        result.textContent = "You win! Paper beats Rock";
        ++humanScore;
    } else if (humanChoice === "scissors" && computerChoice === "paper") {
        result.textContent = "You win! Scissors beats Paper";
        ++humanScore;
    } else if (humanChoice === "rock" && computerChoice === "paper") {
        result.textContent = "You lose! Paper beats Rock";
        ++computerScore;
    } else if (humanChoice === "paper" && computerChoice === "scissors") {
        result.textContent = "You lose! Scissors beats Paper";
        ++computerScore;
    } else if (humanChoice === "scissors" && computerChoice === "rock") {
        result.textContent = "You lose! Rock beats Scissors";
        ++computerScore;
    }
    
    score.textContent = `Your Score: ${humanScore} Computer Score: ${computerScore}`;
    checkResult();
};

let humanScore = 0;
let computerScore = 0;

function checkResult() {
    if (humanScore === 5 || computerScore === 5) endGame();
};

function endGame() {
    if (humanScore > computerScore) {
        gameResult.textContent = "You win the game!";
    } else if (humanScore < computerScore) {
        gameResult.textContent = "You lose the game";
    }
    humanScore = 0;
    computerScore = 0;
    buttons.forEach(button => button.remove());
    addReplayBtn();
};

function addReplayBtn() {
    const replayBtn = document.createElement('button');
    replayBtn.textContent = "Replay";

    const buttonsContainer = document.querySelector('#buttons-container');
    buttonsContainer.appendChild(replayBtn);
    
    replayBtn.addEventListener('click', () => {
        const displayElements = document.querySelectorAll('#display-container div');
        displayElements.forEach(element => element.textContent = "");
        confrontation.textContent = 'Human VS Computer';
        replayBtn.remove();
        buttons.forEach(button => buttonsContainer.appendChild(button));
    });
};