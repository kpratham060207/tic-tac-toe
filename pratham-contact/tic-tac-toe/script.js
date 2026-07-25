/**
 * Simple browser Tic Tac Toe for two players.
 * Click a cell to place X or O. X goes first.
 */

// All eight winning lines as sets of board indexes (0–8)
const WIN_LINES = [
  [0, 1, 2], // top row
  [3, 4, 5], // middle row
  [6, 7, 8], // bottom row
  [0, 3, 6], // left column
  [1, 4, 7], // middle column
  [2, 5, 8], // right column
  [0, 4, 8], // diagonal top-left to bottom-right
  [2, 4, 6], // diagonal top-right to bottom-left
];

// Game state
let board = Array(9).fill(""); // Nine empty cells
let currentPlayer = "Y";
let gameOver = false;

// DOM elements
const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");
const resetBtn = document.getElementById("reset");

/**
 * Build the nine clickable cells and put them on the page.
 */
function createBoard() {
  boardEl.innerHTML = ""; // Clear any old cells (used when restarting)

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("button");
    cell.className = "cell";
    cell.type = "button";
    cell.dataset.index = i; // Remember which board slot this button is
    cell.setAttribute("aria-label", `Cell ${i + 1}`);
    cell.addEventListener("click", onCellClick);
    boardEl.appendChild(cell);
  }
}

/**
 * Handle a click on one board cell.
 */
function onCellClick(event) {
  const index = Number(event.currentTarget.dataset.index);

  // Ignore clicks after the game ends or on a filled cell
  if (gameOver || board[index]) {
    return;
  }

  // Place the current player's mark
  board[index] = currentPlayer;
  event.currentTarget.textContent = currentPlayer;
  event.currentTarget.disabled = true;

  // Check for a win first, then a draw
  if (checkWinner(currentPlayer)) {
    statusEl.textContent = `Player ${currentPlayer} wins!`;
    gameOver = true;
    disableAllCells();
    return;
  }

  if (board.every((cell) => cell !== "")) {
    statusEl.textContent = "It's a draw!";
    gameOver = true;
    return;
  }

  // Switch turns: X -> O, O -> X
  currentPlayer = currentPlayer === "Y" ? "O" : "Y";
  statusEl.textContent = `Player ${currentPlayer}'s turn`;
}

/**
 * Return true if the given player owns any full winning line.
 */
function checkWinner(player) {
  return WIN_LINES.some((line) =>
    line.every((index) => board[index] === player)
  );
}

/**
 * Lock the board so no more moves can be made after a win.
 */
function disableAllCells() {
  boardEl.querySelectorAll(".cell").forEach((cell) => {
    cell.disabled = true;
  });
}

/**
 * Reset state and rebuild an empty board for a new game.
 */
function resetGame() {
  board = Array(9).fill("");
  currentPlayer = "Y";
  gameOver = false;
  statusEl.textContent = "Player Y's turn";
  createBoard();
}

// Start the first game and wire up the reset button
createBoard();
resetBtn.addEventListener("click", resetGame);
