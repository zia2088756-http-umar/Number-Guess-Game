// Generate Random Number
let randomNumber = parseInt(Math.random() * 100 + 1);

// Select Elements
const submit = document.querySelector("#subt");
const userInput = document.querySelector("#guessField");
const guessSlot = document.querySelector(".gusses");
const remaining = document.querySelector(".lastResult");
const lowOrHi = document.querySelector(".lowOrHi");
const startOver = document.querySelector(".resultParse");

// Create New Game Button Element
const p = document.createElement("p");

// Variables
let prevGuess = [];
let numGuess = 1;
let playGame = true;

// Event Listener
submit.addEventListener("click", function (e) {
    e.preventDefault();

    if (!playGame) return; // ✅ Stop if game is over

    const guess = parseInt(userInput.value);
    validateGuess(guess);
});

// Validate Input
function validateGuess(guess) {
    if (isNaN(guess)) {
        alert("Please enter a valid number");
    } else if (guess < 1) {
        alert("Please enter a number greater than 1");
    } else if (guess > 100) {
        alert("Please enter a number less than 100");
    } else {
        prevGuess.push(guess);

        if (numGuess > 10) {   // ✅ FIXED CONDITION
            displayGuess(guess);
            displayMessage(`Game Over. Random Number was ${randomNumber}`);
            endGame();
        } else {
            displayGuess(guess);
            checkGuess(guess);
        }
    }
}

// Check Guess
function checkGuess(guess) {
    if (guess === randomNumber) {
        displayMessage("🎉 You guessed it right!");
        endGame();
    } else if (guess < randomNumber) {
        displayMessage("📉 Number is TOO LOW");
    } else {
        displayMessage("📈 Number is TOO HIGH");
    }
}

// Display Guess
function displayGuess(guess) {
    userInput.value = "";
    guessSlot.innerHTML += `${guess}, `;
    numGuess++;
    remaining.innerHTML = `${10 - (numGuess - 1)}`; // ✅ FIXED
}

// Display Message
function displayMessage(message) {
    lowOrHi.innerHTML = `<h2>${message}</h2>`;
}

// End Game
function endGame() {
    userInput.value = "";
    userInput.setAttribute("disabled", "");

    p.innerHTML = `<h2 id="newGame" style="cursor:pointer;">Start New Game</h2>`;
    startOver.appendChild(p);

    playGame = false;

    newGame();
}

// Start New Game
function newGame() {
    const newGameButton = document.querySelector("#newGame");

    newGameButton.addEventListener("click", function () {
        randomNumber = parseInt(Math.random() * 100 + 1);

        prevGuess = [];
        numGuess = 1;

        guessSlot.innerHTML = "";
        remaining.innerHTML = "10";
        lowOrHi.innerHTML = "";

        userInput.removeAttribute("disabled");
        userInput.value = "";

        startOver.removeChild(p);

        playGame = true;
    });
}