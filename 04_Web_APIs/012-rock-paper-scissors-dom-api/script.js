// ### DOM API: Rock, Paper, Scissors

/*
Objective

In this exercise, you'll build a simple Rock-Paper-Scissors game using HTML, CSS (via Tailwind CSS), and JavaScript. This game will allow a user to play against the computer, and it will keep track of the score.

Instructions and setup

    HTML with Tailwind CSS:
        A card at the top to display the score (User vs. Computer).
        A card with three buttons for selecting Rock, Paper, or Scissors.
        An empty card to display the result of each round.
        A button to play the round.

    JavaScript:
        Listen for a click on the play button.
        Check if the user selected something; if not, alert the user.
        Mark the user selected button in some way.
        Randomly select Rock, Paper, or Scissors for the computer.
        Compare the user's selection with the computer's selection.
        Display the result in the output area.
        Update the score and the DOM accordingly.
*/

const playButton = document.querySelector('#play-button');
const rock = document.querySelector('#rock');
const paper = document.querySelector('#paper');
const scissors = document.querySelector('#scissors');
const selection = document.querySelector('#selection');
const buttons = selection.querySelectorAll('button');

let userScore = 0;
let computerScore = 0;
const userScoreDisplay = document.querySelector('#user-score');
const computerScoreDisplay = document.querySelector('#computer-score');
const result = document.querySelector('#result');

let humanMove = '';

const highlightClasses = ['ring-4', 'ring-offset-2', 'ring-gray-800'];

const toggleButton = (clickedButton) => {
    buttons.forEach((button) => {
        button.classList.remove(...highlightClasses);
    });
    clickedButton.classList.add(...highlightClasses);
};

const gameLogic = (humanMove) => {

    // prior code from command-line-games

    const validMoves = ['rock', 'paper', 'scissors'];
    const randomChoice = Math.floor(Math.random()*3);
    const computerMove = validMoves[randomChoice];
    
    let winner = '';
    let message = '';
    
    if (humanMove === computerMove) {
        winner = 'none';
    } else {
        switch (humanMove) {
        case 'rock':
            if (computerMove === 'scissors') {
                winner = 'human';
            } else {
                winner = 'computer';
            }
            break;
        case 'paper':
            if (computerMove === 'rock') {
                winner = 'human';
            } else {
                winner = 'computer';
            }
            break;
        case 'scissors':
            if (computerMove === 'paper') {
                winner = 'human';
            } else {
                winner = 'computer';
            }
            break;
        }
    }
    
    switch (winner) {
        case 'human':
            message = 'You win!';
            break;
        case 'computer':
            message = 'You lose!';
            break;
        case 'none':
            message = 'You drew!'
            break;
    }
    
    console.log(`You chose ${humanMove}. Computer chose ${computerMove}. ${message}`);
    
    const resultMessage = `You chose ${humanMove}. Computer chose ${computerMove}. ${message}`;

    const resultObject = {
        winner: winner,
        computerMove: computerMove,
        resultMessage: resultMessage
    };
    
    return resultObject;
    
};

playButton.addEventListener('click', (e) => {
    if (humanMove) {
        const resultObject = gameLogic(humanMove);
        if (resultObject.winner === 'human') {
            userScore += 1;
            userScoreDisplay.textContent = userScore;
        } else if (resultObject.winner === 'computer') {
            computerScore +=1;
            computerScoreDisplay.textContent = computerScore;
        }
        result.textContent = resultObject.resultMessage;
    } else {
        alert('Please select your move before playing!');
    }
});

selection.addEventListener('click', (e) => {
    const button = e.target.closest('button');
    if (!button) return;
    humanMove = button.id;
    toggleButton(button);
});