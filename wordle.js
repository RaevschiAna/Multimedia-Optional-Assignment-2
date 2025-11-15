window.onload = function () {
    const words = ["table", "chair", "piano", "mouse", "house", "plant", "brain", "cloud", "beach", "fruit"];
    let board = document.getElementById('board');
    let guessButton = document.getElementById('guessButton');
    let guessInput = document.getElementById('guessInput');
    let newGameButton = document.getElementById('newGameButton');
    let message = document.getElementById('message');

    let gamesPlayed = 0;
    let wins = 0;
    let currentStreak = 0;

    let word;
    let tries;
    let gameOver;

    function initBoard() {
        board.innerHTML = '';
        for (let i = 0; i < 6; i++) {
            let row = document.createElement('div');
            row.classList.add('row');
            board.append(row);

            for (let j = 0; j < 5; j++) {
                let cell = document.createElement('div');
                cell.classList.add('cell');
                cell.setAttribute('data-row', i);
                cell.setAttribute('data-column', j);
                row.append(cell);
            }
        }
    }

    function startGame() {
        word = words[Math.floor(Math.random() * words.length)].toUpperCase();
        tries = 0;
        gameOver = false;
        message.textContent = '';
        initBoard();
        guessInput.value = '';
        guessInput.disabled = false;
        guessButton.disabled = false;
        newGameButton.style.display = 'none';
        console.log("Target word:", word);
    }

    function updateStats(win) {
        gamesPlayed++;
        if (win) {
            wins++;
            currentStreak++;
        } else {
            currentStreak = 0;
        }
        document.getElementById('gamesPlayed').textContent = gamesPlayed;
        document.getElementById('winPercent').textContent = Math.round((wins / gamesPlayed) * 100);
        document.getElementById('currentStreak').textContent = currentStreak;
    }

    function validateGuess(guess) {
        if (guess.length !== 5) {
            message.textContent = "Guess must be exactly 5 letters.";
            return false;
        }
        message.textContent = '';
        return true;
    }

    function giveFeedback(guess) {
        let wordCopy = word.split('');
        let guessCopy = guess.split('');
        let row = tries;

        for (let i = 0; i < 5; i++) {
            let cell = document.querySelector(`[data-row="${row}"][data-column="${i}"]`);
            cell.textContent = guess[i];
            if (guess[i] === word[i]) {
                cell.classList.add('green', 'flip');
                wordCopy[i] = null;
                guessCopy[i] = null;
            }
        }

        for (let i = 0; i < 5; i++) {
            if (!guessCopy[i]) continue;
            let cell = document.querySelector(`[data-row="${row}"][data-column="${i}"]`);
            let index = wordCopy.indexOf(guessCopy[i]);
            if (index !== -1) {
                cell.classList.add('yellow', 'flip');
                wordCopy[index] = null;
            } else {
                cell.classList.add('red', 'flip');
            }
        }
    }

    function makeGuess() {
        if (gameOver) return;
        let guess = guessInput.value.toUpperCase();

        if (!validateGuess(guess)) return;

        giveFeedback(guess);

        if (guess === word) {
            message.textContent = "You won!";
            gameOver = true;
            updateStats(true);
            newGameButton.style.display = 'inline-block';
        } else if (tries === 5) {
            message.textContent = `You lost! The word was: ${word}`;
            gameOver = true;
            updateStats(false);
            newGameButton.style.display = 'inline-block';
        }

        tries++;
        guessInput.value = '';
        guessInput.focus();
    }

    guessButton.addEventListener('click', makeGuess);
    guessInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') makeGuess();
    });

    newGameButton.addEventListener('click', startGame);

    startGame();
};
