/**
 * ===============================================================
 * TIC-TAC-TOE GAME LOGIC - STEP BY STEP (Hindi)
 * ===============================================================
 * Khel ko banane aur chalane ka pura tarika (Logic):
 * 
 * Step 1: HTML Elements ko Select Karna. (Jaise 9 boxes, restart button, status text).
 * Step 2: Game State Variables banana. Hum ek array `boardValues` banayenge jo track 
 *         karega ki kis box mein "X" hai aur kis mein "O". `currentPlayer` se
 *         pata chalega ki abhi kiski baari hai.
 * Step 3: Winning Conditions batana. 8 tarike hote hain jeetne ke (3 rows, 3 cols, 2 diagonals).
 * Step 4: Game Shuru (Initialize) Karna. Har ek box par "click" event lagana taaki jab bhi 
 *         koi box par click kare toh `cellClicked` function chale.
 * Step 5: Click Hone Par (cellClicked):
 *         - Check karna ki box khaali hai ya nahi.
 *         - Box mein current player ka mark (X ya O) dalna (`updateCell`).
 *         - Click sound play karna.
 *         - Check karna ki kya koi jeeta kya? (`checkWinner`).
 * Step 6: Winner Check Karna (checkWinner):
 *         - Saari 8 winning conditions ko loop karke check karna 
 *           ki kya teen boxes mein ek hi mark (X ya O) hai.
 *         - Agar koi jeeta, toh Celebration effects (background, sound, confetti) chalana. 
 *         - Agar sab bhar gaye aur koi nahi jeeta toh "Draw" bolna.
 * Step 7: Player Change Karna (`changePlayer`). Agar "X" tha toh "O" kar dena.
 * Step 8: Restart Game (`restartGame`). Sab kuch wapas shuru se (khali logic aur screen clear) kar dena.
 * ===============================================================
 */

// 1. Select all the HTML elements we need to change or interact with
const cells = document.querySelectorAll('.cell'); // Selects all 9 game boxes
const statusText = document.getElementById('status'); // Selects the paragraph showing game status
const resetBtn = document.getElementById('reset-btn'); // Selects the restart button
const applauseSound = document.getElementById('applause-sound'); // Selects our audio element for applause on win

// 2. Variables to keep track of game state at any given point
let boardValues = ["", "", "", "", "", "", "", "", ""]; // Array holding 9 empty strings representing our logic board
let currentPlayer = "X"; // Variable to track whose turn it is (game starts with player "X")
let isGameActive = true; // Boolean flag to check if game is still going on or if it stopped

// 3. We define all 8 winning combinations (indexes of rows, columns, and diagonals)
const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Horizontal rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Vertical columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
];

// 4. Setup Audio Context to generate click sounds without needing external files
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playClickSound() {
    if(audioCtx.state === 'suspended') { audioCtx.resume(); } // Required for Chrome's auto-play policy
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    oscillator.type = 'sine'; // Smooth tone
    oscillator.frequency.setValueAtTime(400, audioCtx.currentTime); // 400Hz
    oscillator.frequency.exponentialRampToValueAtTime(600, audioCtx.currentTime + 0.1);
    gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime); // Volume
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1); // Fade out
    
    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.1); // Stop playing after 0.1 seconds
}

// Start the game by calling the initializing function below
initializeGame(); 

// Function that sets up all event listeners for the game
function initializeGame() {
    // For each box element in the board...
    cells.forEach((cell) => {
        // ...add a "click" event listener which triggers the 'cellClicked' logic
        cell.addEventListener("click", cellClicked);
    });
    // Add "click" event listener on the restart button to run 'restartGame' logic
    resetBtn.addEventListener("click", restartGame);
}

// Function that runs when any box is clicked by a user
function cellClicked() {
    const cellIndex = this.getAttribute("data-index"); // Find out which cell specifically was clicked

    // Check if the cell already has an 'X' or 'O' in it, OR if the game has ended
    // If either condition is true, stop executing code any further
    if (boardValues[cellIndex] !== "" || !isGameActive) {
        return; 
    }

    // Update out logic array and physically show 'X'/'O' on screen
    updateCell(this, cellIndex);

    // Call function to check if this recent move won the game
    checkWinner();
}

// Function to update the cell visually and logically
function updateCell(cell, index) {
    boardValues[index] = currentPlayer; // Logically add 'X' or 'O' in our tracker array
    cell.innerText = currentPlayer; // Visually update the HTML inside the clicked box
    playClickSound(); // Play our generated click sound!
}

// Function to check if someone has won the game or if it's a draw match
function checkWinner() {
    let roundWon = false; // Flag to track if someone won this exact round
    let winningCells = []; // Array to remember WHICH 3 cells caused the win

    // Loop through all 8 possible winning combinations
    for (let i = 0; i < winningConditions.length; i++) {
        const condition = winningConditions[i]; // Store single condition array (like [0, 1, 2])
        
        // Grab the values from our logic board matching the 3 indexes in the winning condition
        const cellA = boardValues[condition[0]];
        const cellB = boardValues[condition[1]];
        const cellC = boardValues[condition[2]];

        // If any of the 3 cells are realistically empty, no one has won on this specific line yet.
        if (cellA === "" || cellB === "" || cellC === "") {
            continue;
        }

        // If all 3 cells are completely identical (all 'X' or all 'O'), we have a winner!
        if (cellA === cellB && cellB === cellC) {
            roundWon = true; // Mark that someone indeed won
            winningCells = condition; // Save the 3 winning positions for adding animations later
            break; // Stop looping early since we found our winner
        }
    }

    // Check if a winner was successfully found from the loop above
    if (roundWon) {
        statusText.innerText = `Player ${currentPlayer} Wins!`; // Show winning message on screen
        isGameActive = false; // Stop the game completely so users can't click anymore

        // --- Trigger Special Winning Effects ---
        
        // 1. Play Applause MP3 Sound
        applauseSound.currentTime = 0; // REstart audio if it was already playing
        applauseSound.play(); 

        // 2. Change Overall Website Background Color Effect
        document.body.classList.add('win-background');
        document.getElementById('container').classList.add('win-container-glow');

        // 3. Highlight the exactly 3 winning cells with CSS bounce animation
        cells[winningCells[0]].classList.add("win-cell");
        cells[winningCells[1]].classList.add("win-cell");
        cells[winningCells[2]].classList.add("win-cell");

        // 4. Trigger amazing Confetti particle effect using external library
        if (typeof confetti === 'function') {
            confetti({
                particleCount: 200, // Amount of confetti
                spread: 100, // How wide they spread before falling
                origin: { y: 0.6 }, // Start position (slightly below middle of screen)
                colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff'] // Fancy colors!
            });
        }
        
        return; // End function immediately
    }

    // If no one won, check if there are any empty spaces left to declare a draw
    // If the boardValues array does NOT include any empty "" strings...
    if (!boardValues.includes("")) {
        statusText.innerText = "Game ended in a draw!"; // Show draw message on screen
        isGameActive = false; // Stop the game
        return; 
    }

    // If no one won and board isn't completely full, give the chance to the other player
    changePlayer();
}

// Function to switch user turns between Player X and Player O
function changePlayer() {
    // If currentPlayer is currently "X", change it to "O". Otherwise, change it back to "X".
    currentPlayer = (currentPlayer === "X") ? "O" : "X"; 
    // Update the on-screen text to visually show whose turn it is now
    statusText.innerText = `Player ${currentPlayer}'s turn`;
}

// Function to reset the entire game state and visuals back to the starting point
function restartGame() {
    currentPlayer = "X"; // Reset player back to default X
    boardValues = ["", "", "", "", "", "", "", "", ""]; // Clear logic array history
    isGameActive = true; // Resume game active state
    statusText.innerText = `Player ${currentPlayer}'s turn`; // Reset turn text back to X

    // Remove Applause sound if it's still playing
    applauseSound.pause();
    applauseSound.currentTime = 0;

    // Remove background win effects
    document.body.classList.remove('win-background');
    document.getElementById('container').classList.remove('win-container-glow');

    // Loop through all HTML cell boxes and empty out their printed text visibly
    cells.forEach((cell) => {
        cell.innerText = ""; // Clear text
        cell.classList.remove("win-cell"); // Remove the green winning animation if present
    });
}
