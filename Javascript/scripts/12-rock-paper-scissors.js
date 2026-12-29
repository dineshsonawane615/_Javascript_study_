const score = JSON.parse(localStorage.getItem
    ('score')) || {
    wins: 0,
    losses: 0,
    ties: 0
};

updateScoreElement();

/*
if(!score) {
// if (score === null) {
    score = {
        wins: 0,
        losses: 0,
        ties: 0
    };
}
*/

// localStrorage.getItem('message');
// console.log(localStorage.getItem('message'));

let isAutoplaying = false;
let intervalId;


const autoPaly = () => {

};
function autoPlay() {
    if (!isAutoplaying) {
        intervalId = setInterval(() => {
            const playerMove = pickComputerMove();
            playGame(playerMove);
        }, 1000);
        isAutoplaying = true;
    } else {
        clearInterval(intervalId);
        isAutoplaying = false;
    }
}

document.querySelector('.js-rock-button')
    .addEventListener('click', () => {
        playGame('rock');
    });


document.body.addEventListener('keydown', (event) => {
    // console.log(event.key);
    if (event.key === 'r'){
        playGame('rock');
    } else if (event.key === 'p'){
        playGame('paper');
    } else if (event.key === 's'){
        playGame('scissors')
    }
});

function playGame(playerMove) {
    const computerMove = pickComputerMove();
    let result = '';
    if (playerMove === 'scissors') {
        if (computerMove === 'rock') {
            result = 'You lose';
        } else if (computerMove === 'paper') {
            result = 'You win';
        } else {
            result = 'Tie';
        }
    } else if (playerMove === 'rock') {
        if (computerMove === 'rock') {
            result = 'Tie';
        } else if (computerMove === 'paper') {
            result = 'You lose';
        } else {
            result = 'You win';
        }
    } else {
        if (computerMove === 'rock') {
            result = 'You win';
        } else if (computerMove === 'paper') {
            result = 'Tie';
        } else {
            result = 'You lose';
        }
    }


    if (result === 'You win') {
        score.wins += 1;
    } else if (result === 'You lose') {
        score.losses += 1;
    } else if (result === 'Tie') {
        score.ties += 1;
    }

    // localStorage.setItem('message', 'Hello')
    localStorage.setItem('score', JSON.stringify(score));

    updateScoreElement();

    document.querySelector('.js-result').
        innerHTML = result;
    document.querySelector('.js-moves').
        innerHTML = `you
        <img src="images/${playerMove}-emoji.png" class="move-icon">
        <img src="images/${computerMove}-emoji.png" class="move-icon">
        Computer`;

    // alert(`You picked ${playerMove}. Computer picked ${computerMove}. ${result}
    // wins: ${score.wins}, losses: ${score.losses}, ties: ${score.ties}`);

}

function updateScoreElement() {
    document.querySelector('.js-score').
        innerHTML = `wins: ${score.wins}, losses: ${score.losses}, ties: ${score.ties}`;

}

// let computerMove = '';
function pickComputerMove() {
    const randomNumber = Math.random();
    let computerMove = '';

    if (randomNumber < 1 / 3) {
        computerMove = 'rock';
    } else if (randomNumber < 2 / 3) {
        computerMove = 'paper';
    } else {
        computerMove = 'scissors';
    }
    return computerMove;
}