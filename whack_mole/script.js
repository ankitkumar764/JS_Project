/**
 * ===============================================================
 * WHACK-A-MOLE GAME LOGIC - STEP BY STEP (Hindi)
 * ===============================================================
 * Khel ko banane aur chalane ka pura tarika (Logic):
 * 
 * Step 1: Zaruri Elements pakadna (holes, moles, score board).
 * Step 2: Game ka Status tay karna (Score kya hai, time khatam hua ya nahi). LocalStorage se
 *         picchla High Score padhna taaki naya record check ho sake.
 * Step 3: Random Time aur Random Hole banana. Mole (chuha) kab aur kahan se nikalna hai,
 *         uski speed randomly set karna aur check karna ki ek hi jagah lagaatar na nikle.
 * Step 4: Peep (Mole ko bahar nikalna). 'up' CSS class laga kar mole ko dikhana, 
 *         aur setTimeout se wapas chhupa dena. Jab tak timeUp na ho jaye, ye repeat karna.
 * Step 5: Start Game - Game ko reset karke 15 seconds ka timeout set karna. Timeout hote
 *         hi check karna ki kya naya High Score bana hai ya nahi.
 * Step 6: Winner Check / High Score Check: Agar naya score purane high score se zyada hai, 
 *         toh usko Local Storage mein save karna aur Win effects (Confetti, Golden Screen, Sound) chalana.
 * Step 7: Whack (Hathoda maarna). Jab mole par click ho, check karna ki click real hai,
 *         Score badhana aur usi waqt 'up' class hata dena taaki mole turant gayab ho jaye.
 * ===============================================================
 */

// -- 1. ELEMENT SELECTIONS --
const holes = document.querySelectorAll('.hole'); // Game board ke saare gadhon (holes) 
const scoreBoard = document.getElementById('score'); // Score dikhane wle span text
const highScoreBoard = document.getElementById('high-score'); // High score display ke liye ID uthai
const moles = document.querySelectorAll('.mole'); // Saare chuhe(moles)
const startBtn = document.getElementById('start-btn'); // Start game button
const applauseSound = document.getElementById('applause-sound'); // Naya aawaz (sound) wala button / element jo hide hai.

// -- 2. KUCH ZAROORI VARIABLES (STATES) BANAO --
let lastHole; 
let timeUp = false; // Batane k liye ki Game abhi End hua ki nahi
let score = 0; // Kitne sahi hit mare, uska vartaman (current) score record.
let gameTimer; // Timer rukwane ke liye var banaya.


// -- NAYA LOCAL STORAGE FEATURE !! --
// Memory me rakha record: Local Storage se apka 'whackHighScore' naam se score padh rhe h, or agar vaha kuvh nHi save h(user pehlk bar aya h) toh ussey '0' default de rehe h. 
let highScore = localStorage.getItem('whackHighScore') || 0; 
highScoreBoard.textContent = highScore; // Screen/Board pe purana laya gaya High-Score Update krdia!


// -- 3. RANDOM TIME (SAMAY) BANAO --
function randomTime(min, max) {
    return Math.round(Math.random() * (max - min) + min); 
}

// -- 4. RANDOM HOLE (GADDHA) CHUNO --
function randomHole(holesList) {
    const index = Math.floor(Math.random() * holesList.length);
    const hole = holesList[index];
    
    // Check trick: AGAR ye naya hole aur PICHLA HOLE ek dam same lag rba h. 
    if (hole === lastHole) {
        return randomHole(holesList); 
    }
    lastHole = hole; 
    return hole; 
}


// Naya feature: Hathode ki Bonk/Hit awaz paida karne k lie code. Same Tic-Tac wala logic.
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playClickSound() {
    if(audioCtx.state === 'suspended') { audioCtx.resume(); } 
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    // Thoda "Sqaure" format m wave hai.. yani hammer / plastic ki awz k jaise tone nikligi
    oscillator.type = 'square'; 
    oscillator.frequency.setValueAtTime(200, audioCtx.currentTime); 
    oscillator.frequency.exponentialRampToValueAtTime(50, audioCtx.currentTime + 0.1);
    gainNode.gain.setValueAtTime(0.4, audioCtx.currentTime); 
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1); 
    
    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.1); 
}


// -- 5. MOLE KE UPAR AANE(POP!) KI MUKHYA MACHINE --
function peep() {
    const time = randomTime(500, 1000); 
    const hole = randomHole(holes); 
    hole.classList.add('up'); 
    
    setTimeout(() => {
        hole.classList.remove('up'); 
        if (!timeUp) {
            peep(); 
        }
    }, time);
}


// -- 6. START GAME TRIGGER --
function startGame() {
    scoreBoard.textContent = 0; 
    timeUp = false; 
    score = 0; 
    
    // ---- PURANE/WINNING THEME KO HATAO -----
    // Jaise hi koi "Naya Game" khele, purani shaan o shockat (Golden background wagira) ko wapas norml background pr reset karnaa jrori he warna laga rhega.
    document.body.classList.remove('win-background');
    document.getElementById('container').classList.remove('win-container-glow');
    applauseSound.pause(); // bajti hui taali bhu rukk jaye
    applauseSound.currentTime = 0; // Taali waps shuru tk pahuch jyee
    
    // Game ki jaan (Peep) shru karo:  Chuhe bahar aane lagge.
    peep(); 
    
    // Aur ek bada wala timer laga diya, pura Khel 15 secs k lie set ki h.
    gameTimer = setTimeout(() => {
        timeUp = true; // Is se loops ruk jayengi
        
        // --- !!! GAME OVER LOGIC !! (HIGH SCORE CHECK) !!! ---
        
        // CHECK MUKKO DI GAYI - Kya Abhi abhi ka score > Storage wle High Score se zyada hai?
        if (score > highScore) {
            
            // Han!! Jyada ha! Ab naya Record Ban giyaa!
            highScore = score; // varible value ko overwrite kro..
            
            // !! OR BROWSER KI LOCAL STORAGE (MEMORY) MEH USSE EK BAR FIR SE "SET" YA SAVE KARDO !!
            localStorage.setItem('whackHighScore', highScore); 
            
            // Text pr vi dikhawa karlo (Board text change kardo!)
            highScoreBoard.textContent = highScore; 
            
            // !! SPECIAL MAGICAL WINNING EFFECTS PLAY KARO !!
            // 1. MP3 Applause/Taaliyo ki aawaz chalao
            applauseSound.play();
            
            // 2. Body pr sunehri (Golden Theme) Design / background chipka do JS k madhdym se ('style.css padhe!')
            document.body.classList.add('win-background');
            document.getElementById('container').classList.add('win-container-glow');
            
            // 3. Khusi k maare Confetti (Faike huue kachara particle library) ko chalado!
            if (typeof confetti === 'function') {
                confetti({
                    particleCount: 250, // Bhar khy patkhe..
                    spread: 120, // dur failaoo..
                    origin: { y: 0.6 },
                    colors: ['#FFD700', '#FFA500', '#FF8C00'] // Sonay k rang ke.. (Gold / Orange confetti)
                });
            }
            
            // Ek meetha sa pop up Message ki naya record bN gy h!
            alert(`🔥 NAYA RECORD! Aapka shandar score hai: ${score}. Awesome! 🔥`);
            
        } else {
             // Warna High score break nahi hua toh wahi normal message - "Better luck Next Time.."
            alert("Game Over! Aapko mile: " + score + " points."); 
        }

    }, 15000); 
}

// -- 7. HITTING MACHINE --
function whack(event) {
    if(!event.isTrusted) return; 
    
    score++; 
    this.parentNode.classList.remove('up'); 
    scoreBoard.textContent = score; 

    // Jab real me user hathoudaa(hammer) marta he aur kam ho jts h tab hit par 'bonk' sound effect dena he
    playClickSound(); 
}

// -- 8. LISTENERS.. --
moles.forEach(mole => mole.addEventListener('click', whack));
startBtn.addEventListener('click', startGame);
