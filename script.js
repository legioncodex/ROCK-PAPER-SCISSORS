// Game State
let score = parseInt(localStorage.getItem("rpslsScore")) || 0;
const choices = ["rock", "paper", "scissors", "lizard", "spock"];

// DOM Elements
const scoreElement = document.getElementById("score");
const choicesView = document.getElementById("choicesView");
const resultsView = document.getElementById("resultsView");
const playerChoiceElement = document.getElementById("playerChoice");
const houseChoiceElement = document.getElementById("houseChoice");
const playerIcon = document.getElementById("playerIcon");
const houseIcon = document.getElementById("houseIcon");
const resultText = document.getElementById("resultText");
const playAgainBtn = document.getElementById("playAgain");
const rulesBtn = document.getElementById("rulesBtn");
const modalOverlay = document.getElementById("modalOverlay");
const closeBtn = document.getElementById("closeBtn");
const choiceBtns = document.querySelectorAll(".choice-btn");

// SVG Icons
const icons = {
  scissors: `<img src="./images/icon-scissors.svg" alt="Scissors">`,

  spock: `<img src="./images/icon-spock.svg" alt="Spock">`,

  paper: `<img src="./images/icon-paper.svg" alt="Paper">`,

  lizard: `<img src="./images/icon-lizard.svg" alt="Lizard">`,

  rock: `<img src="./images/icon-rock.svg" alt="Rock">`,
};

// Initialize score
scoreElement.textContent = score;

// Determine winner
function determineWinner(player, house) {
  if (player === house) return "draw";

  const beats = {
    scissors: ["paper", "lizard"],
    paper: ["rock", "spock"],
    rock: ["lizard", "scissors"],
    lizard: ["spock", "paper"],
    spock: ["scissors", "rock"],
  };

  return beats[player].includes(house) ? "win" : "lose";
}

// Play round
function playRound(playerChoice) {
  // Hide choices, show results
  choicesView.style.display = "none";
  resultsView.classList.add("show");

  // Set player choice
  playerChoiceElement.className = `result-circle ${playerChoice}`;
  playerIcon.innerHTML = icons[playerChoice];
  playerIcon.style.display = "block";

  // Reset house choice to empty
  houseChoiceElement.className = "result-circle empty";
  houseIcon.style.display = "none";

  // Generate house choice after delay
  setTimeout(() => {
    const houseChoice = choices[Math.floor(Math.random() * choices.length)];
    houseChoiceElement.className = `result-circle ${houseChoice}`;
    houseIcon.innerHTML = icons[houseChoice];
    houseIcon.style.display = "block";

    // Determine and show result
    const result = determineWinner(playerChoice, houseChoice);

    if (result === "win") {
      resultText.textContent = "You Win";
      playerChoiceElement.classList.add("winner");
      score++;
    } else if (result === "lose") {
      resultText.textContent = "You Lose";
      houseChoiceElement.classList.add("winner");
      score--;
    } else {
      resultText.textContent = "Draw";
    }

    // Update and save score
    scoreElement.textContent = score;
    localStorage.setItem("rpslsScore", score);
  }, 1000);
}

// Reset game
function resetGame() {
  choicesView.style.display = "flex";
  resultsView.classList.remove("show");
  playerChoiceElement.classList.remove("winner");
  houseChoiceElement.classList.remove("winner");
}

// Event Listeners
choiceBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const choice = btn.dataset.choice;
    playRound(choice);
  });
});

playAgainBtn.addEventListener("click", resetGame);

rulesBtn.addEventListener("click", () => {
  modalOverlay.classList.add("show");
});

closeBtn.addEventListener("click", () => {
  modalOverlay.classList.remove("show");
});

modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) {
    modalOverlay.classList.remove("show");
  }
});

// Keyboard accessibility
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modalOverlay.classList.contains("show")) {
    modalOverlay.classList.remove("show");
  }
});
