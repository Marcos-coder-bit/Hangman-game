let currentWord = "";
let displayedWord = [];
let wrongLetters = [];
let attempts = 6;
let score = 0;

function startGame(level = "medium") {
    const list = words[level];
    currentWord = list[Math.floor(Math.random() * list.length)];
    displayedWord = Array(currentWord.length).fill("_");
    wrongLetters = [];
    attempts = 6;
    updateUI();
}

function updateUI() {
    document.getElementById("word").innerText = displayedWord.join(" ");
    document.getElementById("wrong").innerText = wrongLetters.join(", ");
    document.getElementById("attempts").innerText = attempts;
    document.getElementById("score").innerText = score;
}

function play() {
    const input = document.getElementById("letter");
    const letter = input.value.toLowerCase();
    input.value = "";

    if (!letter || wrongLetters.includes(letter) || displayedWord.includes(letter))
        return;

    if (currentWord.includes(letter)) {
        for (let i = 0; i < currentWord.length; i++) {
            if (currentWord[i] === letter)
                displayedWord[i] = letter;
        }
        score += 10;
    } else {
        wrongLetters.push(letter);
        attempts--;
    }

    checkGame();
    updateUI();
}

function checkGame() {
    if (!displayedWord.includes("_")) {
        document.getElementById("message").innerText = "🎉 Vitória!";
        saveRanking(score);
    }

    if (attempts <= 0) {
        document.getElementById("message").innerText =
            "💀 Derrota! Palavra: " + currentWord;
    }
}

function restart() {
    document.getElementById("message").innerText = "";
    startGame();
}

startGame();