let currentAnswer = 0;
let timeLeft = 20;
let timerInterval;

const screens = {
    start: document.getElementById('start-screen'),
    game: document.getElementById('game-screen'),
    result: document.getElementById('result-screen')
};

const timerContainer = document.getElementById('timer-container');
const timerDisplay = document.getElementById('time-left');
const questionDisplay = document.getElementById('question');
const questionBox = document.getElementById('question-box');
const optionsContainer = document.getElementById('options-container');
const optionButtons = document.querySelectorAll('.option-btn');
const resultTitle = document.getElementById('result-title');
const resultMessage = document.getElementById('result-message');
const correctAnswerDisplay = document.getElementById('correct-answer-display');
const gameBox = document.getElementById('game-box');
const emojiResult = document.getElementById('emoji-result');

function switchScreen(screenName) {
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
    });
    screens[screenName].classList.add('active');
}

function generateQuestion() {
    const operations = ['+', '-', 'x', ':'];
    const op = operations[Math.floor(Math.random() * operations.length)];
    let a, b;

    if (op === '+') {
        a = Math.floor(Math.random() * 41) - 20;
        b = Math.floor(Math.random() * 41) - 20;
        currentAnswer = a + b;
    } else if (op === '-') {
        a = Math.floor(Math.random() * 41) - 20;
        b = Math.floor(Math.random() * 41) - 20;
        currentAnswer = a - b;
    } else if (op === 'x') {
        a = Math.floor(Math.random() * 15) - 7;
        b = Math.floor(Math.random() * 15) - 7;
        currentAnswer = a * b;
    } else if (op === ':') {
        b = Math.floor(Math.random() * 9) + 1;
        if (Math.random() > 0.5) b = -b;
        currentAnswer = Math.floor(Math.random() * 15) - 7;
        a = currentAnswer * b;
    }

    let displayB = b < 0 ? `(${b})` : b;
    questionDisplay.innerText = `${a} ${op} ${displayB}`;
    
    // Generate opsi jawaban
    let options = [currentAnswer];
    while(options.length < 4) {
        let offset = Math.floor(Math.random() * 11) - 5; // -5 sampai 5
        if (offset === 0) offset = 2; // Hindari 0
        let wrongAnswer = currentAnswer + offset;
        
        // Terkadang berikan pengecoh beda tanda (+/-)
        if (Math.random() > 0.7 && currentAnswer !== 0 && !options.includes(-currentAnswer)) {
            wrongAnswer = -currentAnswer;
        }

        if(!options.includes(wrongAnswer)) {
            options.push(wrongAnswer);
        }
    }
    
    // Acak posisi jawaban
    options.sort(() => Math.random() - 0.5);
    
    // Render opsi ke tombol
    optionButtons.forEach((btn, index) => {
        btn.innerText = options[index];
        btn.value = options[index];
        btn.disabled = false; // Aktifkan tombol
        btn.style.backgroundColor = '#ffffff'; // Reset warna
        btn.style.color = '#2b394a';
    });

    // Animasi muncul soal baru
    questionBox.style.transform = 'scale(0.8)';
    optionsContainer.style.transform = 'scale(0.8)';
    setTimeout(() => {
        questionBox.style.transform = 'scale(1)';
        optionsContainer.style.transform = 'scale(1)';
    }, 150);
}

function startTimer() {
    timeLeft = 20;
    timerDisplay.innerText = timeLeft;
    timerContainer.classList.remove('danger');
    
    timerInterval = setInterval(() => {
        timeLeft--;
        timerDisplay.innerText = timeLeft;
        
        if (timeLeft <= 5) {
            timerContainer.classList.add('danger');
        }
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            endGame(false, true);
        }
    }, 1000);
}

function startGame() {
    switchScreen('game');
    generateQuestion();
    startTimer();
}

function checkAnswer(btn) {
    clearInterval(timerInterval);
    const userAnswer = parseInt(btn.value);
    
    // Nonaktifkan semua tombol agar tidak bisa klik ganda
    optionButtons.forEach(b => b.disabled = true);
    
    if (userAnswer === currentAnswer) {
        // Efek visual benar
        btn.style.backgroundColor = '#2ecc71';
        btn.style.color = 'white';
        setTimeout(() => {
            endGame(true, false);
        }, 500);
    } else {
        // Efek visual salah
        gameBox.classList.add('shake-animation');
        btn.style.backgroundColor = '#e74c3c';
        btn.style.color = 'white';
        
        // Tunjukkan mana jawaban yang benar
        optionButtons.forEach(b => {
            if(parseInt(b.value) === currentAnswer) {
                b.style.backgroundColor = '#2ecc71';
                b.style.color = 'white';
            }
        });
        
        setTimeout(() => {
            gameBox.classList.remove('shake-animation');
            endGame(false, false);
        }, 800);
    }
}

function endGame(isWin, isTimeout) {
    switchScreen('result');
    correctAnswerDisplay.style.display = 'none';
    
    if (isWin) {
        emojiResult.innerText = "🌟🏆🌟";
        resultTitle.innerText = "HEBAT!";
        resultTitle.className = "win-title";
        resultMessage.innerText = "Waahh jawaban kamu tepat sekali! Kamu jenius!";
    } else {
        if (isTimeout) {
            emojiResult.innerText = "⏰💥";
            resultTitle.innerText = "WAKTU HABIS!";
            resultTitle.className = "lose-title";
            resultMessage.innerText = "Kecepatan adalah kunci! Tetap semangat dan coba lagi ya 💪";
        } else {
            emojiResult.innerText = "😅💡";
            resultTitle.innerText = "YAAHH!";
            resultTitle.className = "lose-title";
            resultMessage.innerText = "Jawabanmu kurang tepat. Jangan menyerah, ayo latih lagi ketelitianmu! 💪";
            correctAnswerDisplay.style.display = 'inline-block';
            correctAnswerDisplay.innerText = `Jawaban yang benar: ${currentAnswer}`;
        }
    }
}

function resetGame() {
    startGame();
}
