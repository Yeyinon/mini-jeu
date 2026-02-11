const gamerGrid = document.getElementById("gameGrid");
const movesCounter = document.getElementById("moves");
const timerDisplay = document.getElementById("timer");
const restartBtn = document.getElementById("restartBtn");


let cardsArray = ['🍎', '🍌', '🍇', '🍓', '🍍', '🥝', '🍒', '🥭'];
let gameCards = [];
let firstCard = null;
let secondCard = null;
let moves = 0;


function setupGame() {
    gameCards = [...cardsArray, ...cardsArray];
    gameCards.sort(() => 0.5 - Math.random());

    gamerGrid.innerHTML = "";

    gameCards.forEach((symbol) => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
        <div class="card-inner">
        <div class="card-front"></div>
        <div class="card-back">${symbol}</div>
        </div>
        `;

        gamerGrid.appendChild(card);

        card.addEventListener("click", () => flipCard(card));
    });
}

function flipCard(card) {
    if (card.classList.contains("flipped") || secondCard) return;

    startTimer();

    card.classList.add("flipped");

    if (!firstCard) {
        firstCard = card;
    } else {
        secondCard = card;
        moves++;
        movesCounter.textContent = moves;


        const firstSymbol = firstCard.querySelector(".card-back").textContent;
        const secondSymbol = secondCard.querySelector(".card-back").textContent;

        if (firstSymbol === secondSymbol) {
            firstCard = null;
            secondCard = null;
            setTimeout(checkVictory,300);
        } else {
            firstCard.classList.add("shake");
            secondCard.classList.add("shake");

            setTimeout(() => {
                firstCard.classList.remove("flipped", "shake");
                secondCard.classList.remove("flipped", "shake");
                firstCard = null;
                secondCard = null;
            }, 800);
        }
    }
}

let timer;
let seconds = 0;
let timerStarted = false;

function startTimer() {
    if (timerStarted) return;
    timerStarted = true;

    timer = setInterval(() => {
        seconds++;
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        timerDisplay.textContent = `${mins}:${secs < 10 ? '0' + secs : secs}`;
    }, 1000);
}

function checkVictory() {
    const allFlipped = document.querySelectorAll(".card.flipped").length === gameCards.length;
    if (allFlipped) {
        clearInterval(timer);
        setTimeout(() => {
            alert(`🎉Bravo ! Vous avez terminé le jeu en ${moves} mouvements et ${timerDisplay.textContent} !`);
        }, 300)
    }
}

restartBtn.addEventListener("click", () => {
    clearInterval(timer);
    seconds = 0;
    timerDisplay.textContent = "0:00";
    timerStarted = false;

    moves = 0;
    movesCounter.textContent = moves;

    firstCard = null;
    secondCard = null;

    setupGame();
})

setupGame();