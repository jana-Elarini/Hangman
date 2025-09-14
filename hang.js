const words = ["hangman", "javascript", "website", "developer"];
let selectedWord = words[Math.floor(Math.random() * words.length)];
let guessedLetters = [];
let wrongGuesses = 0;
const maxGuesses = 4;

const word = document.getElementById("word");
const message = document.getElementById("message");
const keyboard = document.getElementById("keyboard");

function updateWord() {
  let display = "";
  for (let letter of selectedWord) {
    if (guessedLetters.includes(letter)) {
      display += letter + " ";
    } else {
      display += "_  ";
    }
  }
  word.textContent = display.trim();
}

function checkWinLose() {
  if (!word.textContent.includes("_")) {
    message.textContent = " You Win!";
    disableAllButtons();
  } else if (wrongGuesses >= maxGuesses) {
    message.textContent = ` You Lose! The word was "${selectedWord}"`;
    disableAllButtons();
  }
}

function handleGuess(letter, button) {
  button.disabled = true;
  if (selectedWord.includes(letter)) {
    guessedLetters.push(letter);
    updateWord();
  } else {
    wrongGuesses++;
  }
  checkWinLose();
}

function disableAllButtons() {
  let buttons = document.querySelectorAll("#keyboard button");
  for (let btn of buttons) {
    btn.disabled = true;
  }
}

function createKeyboard() {
  let letters = "abcdefghijklmnopqrstuvwxyz".split("");
  for (let letter of letters) {
    let btn = document.createElement("button");
    btn.textContent = letter;
    btn.className = "btn btn-outline-primary";
    btn.onclick = function () {
      handleGuess(letter, btn);
    };
    keyboard.appendChild(btn);
  }
}

updateWord();
createKeyboard();



