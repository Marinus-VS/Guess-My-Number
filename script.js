'use strict';

let secretNumber;
let score;
let highscore = 0;

document.addEventListener('DOMContentLoaded', function () {
  resetGame();
});

document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);

  // When there is no input
  if (!guess) {
    document.querySelector('.message').textContent = '⛔ No Number!';

    // Guess is smaller then allowed
  } else if (guess < 1) {
    document.querySelector('.message').textContent = '⛔ Number too small.';

    // Guess is larger than allowed
  } else if (guess > 20) {
    document.querySelector('.message').textContent = '⛔ Number too large.';

    // When player wins
  } else if (guess === secretNumber) {
    document.querySelector('.message').textContent = '🎉 Correct Number!';
    if (score > highscore) {
      highscore = score;
      document.querySelector('.highscore').textContent = highscore;
    }
    document.getElementById('check').disabled = true;
    document.querySelector('body').style.backgroundColor = '#60b347';
    document.querySelector('.number').style.width = '30rem';
    document.querySelector('.number').textContent = secretNumber;

    // When guess is larger then secret number
  } else if (guess > secretNumber) {
    if (score > 1) {
      score--;
      const unit = 1;
      msgHighOrLow(score, unit);
    } else {
      lostGameMsg();
    }

    // When guess is smaller then secret number
  } else if (guess < secretNumber) {
    if (score > 1) {
      score--;
      const unit = 0;
      msgHighOrLow(score, unit);
    } else {
      lostGameMsg();
    }
  } else {
    document.querySelector('.message').textContent =
      '☹️ Wrong number! Try again.';
  }
});

document.querySelector('.again').addEventListener('click', function () {
  document.querySelector('body').style.backgroundColor = '#222222';
  document.querySelector('.number').textContent = '?';
  document.querySelector('.number').style.width = '15rem';
  document.querySelector('.message').textContent = 'Start guessing...';
  document.getElementById('check').disabled = false;
  resetGame();
});

function resetGame() {
  secretNumber = Math.trunc(Math.random() * 20) + 1;
  score = 20;
  document.querySelector('.score').textContent = score;
}

function msgHighOrLow(score, unit) {
  document.querySelector('.message').textContent =
    unit === 1 ? '📈 Guess is too high!' : '📉 Guess is too low!';
  document.querySelector('.score').textContent = score;
}

function lostGameMsg() {
  document.querySelector('.message').textContent = '💥 You have lost the game!';
  document.querySelector('.score').textContent = 0;
  document.querySelector('body').style.backgroundColor = '#d95f57';
  document.querySelector('.number').style.width = '30rem';
  document.querySelector('.number').textContent = secretNumber;
  document.getElementById('check').disabled = true;
}
