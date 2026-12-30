document.addEventListener('DOMContentLoaded', () => {
  const pg = window.Playground;

  if (pg) {
    pg.registerI18n({
      ko: {
        pageTitle: '지뢰 찾기 (Minesweeper) — Playground | hyuni.dev',
        pageDescription: '초급(9×9), 중급(16×16), 고급(30×16) 난이도와 휠클릭 주변 자동 열기를 지원하는 다크 테마 웹 지뢰 찾기 게임.',
        title: '지뢰 찾기',
        hint: '좌클릭: 열기 · 우클릭: 깃발 · 휠클릭: 주변 열기',
        difficultyAriaLabel: '난이도 선택',
        beginner: '초급',
        intermediate: '중급',
        advanced: '고급',
        minesLabel: '남은 지뢰',
        timeLabel: '시간',
        restartTitle: '게임 다시 시작',
        boardAriaLabel: '지뢰 찾기 보드',
        statusReady: '준비',
        statusPlaying: '진행 중',
        statusWon: '승리!',
        statusLost: '게임 오버',
        playAgain: '다시 하기',
        winMessage: '🎉 축하합니다! {time}초 만에 모든 지뢰를 피했습니다!',
        loseMessage: '💥 지뢰를 밟았습니다! 다시 도전해 보세요.',
      },
      en: {
        pageTitle: 'Minesweeper — Playground | hyuni.dev',
        pageDescription: 'Dark-theme web Minesweeper featuring Beginner (9×9), Intermediate (16×16), and Advanced (30×16) boards with middle-click chord reveal.',
        title: 'Minesweeper',
        hint: 'Left-click: Reveal · Right-click: Flag · Middle-click: Chord',
        difficultyAriaLabel: 'Difficulty',
        beginner: 'Beginner',
        intermediate: 'Intermediate',
        advanced: 'Advanced',
        minesLabel: 'MINES',
        timeLabel: 'TIME',
        restartTitle: 'Restart game',
        boardAriaLabel: 'Minesweeper board',
        statusReady: 'Ready',
        statusPlaying: 'Playing',
        statusWon: 'You Win!',
        statusLost: 'Game Over',
        playAgain: 'Play Again',
        winMessage: '🎉 You win in {time} seconds!',
        loseMessage: '💥 Game Over! You hit a mine.',
      },
    });
  }

  const t = (key, vars) => (pg ? pg.t(key, vars) : key);

  let board = [];
  let mines = 10;
  let minesLeft = mines;
  let time = 0;
  let timer;
  let isGameStarted = false;
  let isGameOver = false;
  let gameState = 'ready'; // 'ready' | 'playing' | 'won' | 'lost'
  let currentLevel = 'beginner';
  let width = 9;
  let height = 9;

  const boardElement = document.getElementById('game-board');
  const minesLeftElement = document.getElementById('mines-left');
  const timeElement = document.getElementById('time');
  const restartBtn = document.getElementById('restart-btn');
  const statusIcon = document.getElementById('status-icon');
  const statusText = document.getElementById('status-text');
  const resultBanner = document.getElementById('result-banner');
  const resultMessage = document.getElementById('result-message');
  const playAgainBtn = document.getElementById('play-again-btn');

  const levelButtons = {
    beginner: document.getElementById('beginner'),
    intermediate: document.getElementById('intermediate'),
    advanced: document.getElementById('advanced'),
  };

  Object.entries(levelButtons).forEach(([level, btn]) => {
    btn.addEventListener('click', () => startGame(level));
  });

  restartBtn.addEventListener('click', () => startGame(currentLevel));
  playAgainBtn.addEventListener('click', () => startGame(currentLevel));

  function updateStatusUI() {
    restartBtn.dataset.state = gameState;
    if (gameState === 'ready') {
      statusIcon.textContent = '🙂';
      statusText.textContent = t('statusReady');
      resultBanner.hidden = true;
      resultBanner.className = 'ms-result-banner';
    } else if (gameState === 'playing') {
      statusIcon.textContent = '😎';
      statusText.textContent = t('statusPlaying');
      resultBanner.hidden = true;
      resultBanner.className = 'ms-result-banner';
    } else if (gameState === 'won') {
      statusIcon.textContent = '🏆';
      statusText.textContent = t('statusWon');
      resultBanner.hidden = false;
      resultBanner.className = 'ms-result-banner win';
      resultMessage.textContent = t('winMessage', { time });
    } else if (gameState === 'lost') {
      statusIcon.textContent = '💥';
      statusText.textContent = t('statusLost');
      resultBanner.hidden = false;
      resultBanner.className = 'ms-result-banner lose';
      resultMessage.textContent = t('loseMessage');
    }
  }

  window.addEventListener('playground:langchange', () => {
    updateStatusUI();
  });

  function startGame(level) {
    currentLevel = level;
    Object.entries(levelButtons).forEach(([key, btn]) => {
      btn.classList.toggle('active', key === level);
    });

    if (level === 'beginner') {
      width = 9;
      height = 9;
      mines = 10;
    } else if (level === 'intermediate') {
      width = 16;
      height = 16;
      mines = 40;
    } else if (level === 'advanced') {
      width = 30;
      height = 16;
      mines = 75;
    }
    minesLeft = mines;
    resetGame();
  }

  function resetGame() {
    clearInterval(timer);
    time = 0;
    isGameStarted = false;
    isGameOver = false;
    gameState = 'ready';
    board = [];
    minesLeftElement.textContent = String(minesLeft).padStart(3, '0');
    timeElement.textContent = String(time).padStart(3, '0');
    updateStatusUI();
    createBoard();
  }

  function createBoard() {
    boardElement.innerHTML = '';
    board = [];

    for (let i = 0; i < height; i++) {
      const row = [];
      for (let j = 0; j < width; j++) {
        row.push({
          isRevealed: false,
          isMine: false,
          isFlagged: false,
          isHit: false,
          adjacentMines: 0,
        });
      }
      board.push(row);
    }

    let minesPlanted = 0;
    while (minesPlanted < mines) {
      const x = Math.floor(Math.random() * height);
      const y = Math.floor(Math.random() * width);
      if (!board[x][y].isMine) {
        board[x][y].isMine = true;
        minesPlanted++;
      }
    }

    for (let i = 0; i < height; i++) {
      for (let j = 0; j < width; j++) {
        if (!board[i][j].isMine) {
          board[i][j].adjacentMines = countAdjacentMines(i, j);
        }
      }
    }

    for (let i = 0; i < height; i++) {
      const rowElement = boardElement.insertRow();
      for (let j = 0; j < width; j++) {
        const cellElement = rowElement.insertCell();
        cellElement.classList.add('hidden');
        cellElement.addEventListener('click', () => handleClick(i, j));
        cellElement.addEventListener('contextmenu', (e) => {
          e.preventDefault();
          handleRightClick(i, j);
        });
        cellElement.addEventListener('mousedown', (e) => {
          if (e.button === 1) {
            e.preventDefault();
            handleWheelClick(i, j);
          }
        });
      }
    }
  }

  function countAdjacentMines(x, y) {
    let count = 0;
    for (let i = x - 1; i <= x + 1; i++) {
      for (let j = y - 1; j <= y + 1; j++) {
        if (i >= 0 && i < height && j >= 0 && j < width && board[i][j].isMine) {
          count++;
        }
      }
    }
    return count;
  }

  function beginPlayIfNeeded() {
    if (!isGameStarted) {
      startTimer();
      isGameStarted = true;
      gameState = 'playing';
      updateStatusUI();
    }
  }

  function handleClick(x, y) {
    if (isGameOver) return;
    beginPlayIfNeeded();
    const cell = board[x][y];
    if (cell.isRevealed || cell.isFlagged) return;
    if (cell.isMine) {
      gameOver(x, y);
    } else {
      revealCell(x, y);
    }
  }

  function handleRightClick(x, y) {
    if (isGameOver) return;
    beginPlayIfNeeded();
    const cell = board[x][y];
    if (cell.isRevealed) return;
    if (!cell.isFlagged) {
      if (minesLeft > 0) {
        cell.isFlagged = true;
        minesLeft--;
        updateCellDisplay(x, y);
      }
    } else {
      cell.isFlagged = false;
      minesLeft++;
      updateCellDisplay(x, y);
    }
    minesLeftElement.textContent = String(minesLeft).padStart(3, '0');
  }

  function handleWheelClick(x, y) {
    if (isGameOver) return;
    const cell = board[x][y];
    if (!cell.isRevealed) return;

    const adjacentFlags = countAdjacentFlags(x, y);
    if (adjacentFlags === cell.adjacentMines) {
      for (let i = x - 1; i <= x + 1; i++) {
        for (let j = y - 1; j <= y + 1; j++) {
          if (i >= 0 && i < height && j >= 0 && j < width) {
            const neighbor = board[i][j];
            if (!neighbor.isRevealed && !neighbor.isFlagged) {
              if (neighbor.isMine) {
                gameOver(i, j);
                return;
              }
              revealCell(i, j);
            }
          }
        }
      }
    }
  }

  function countAdjacentFlags(x, y) {
    let count = 0;
    for (let i = x - 1; i <= x + 1; i++) {
      for (let j = y - 1; j <= y + 1; j++) {
        if (
          i >= 0 &&
          i < height &&
          j >= 0 &&
          j < width &&
          board[i][j].isFlagged
        ) {
          count++;
        }
      }
    }
    return count;
  }

  function revealCell(x, y) {
    const cell = board[x][y];
    if (cell.isRevealed || cell.isFlagged) return;
    cell.isRevealed = true;
    updateCellDisplay(x, y);
    if (!cell.isMine && cell.adjacentMines === 0) {
      for (let i = x - 1; i <= x + 1; i++) {
        for (let j = y - 1; j <= y + 1; j++) {
          if (i >= 0 && i < height && j >= 0 && j < width) {
            revealCell(i, j);
          }
        }
      }
    }
    if (!isGameOver) {
      checkWinCondition();
    }
  }

  function updateCellDisplay(x, y) {
    const cellElement = boardElement.rows[x].cells[y];
    const cell = board[x][y];

    cellElement.className = '';
    cellElement.textContent = '';

    if (cell.isFlagged) {
      cellElement.textContent = '🚩';
      cellElement.classList.add('hidden', 'flagged');
    } else if (cell.isRevealed) {
      cellElement.classList.add('revealed');
      if (cell.isMine) {
        cellElement.textContent = '💣';
        cellElement.classList.add('mine');
        if (cell.isHit) {
          cellElement.classList.add('mine-hit');
        }
      } else if (cell.adjacentMines > 0) {
        cellElement.textContent = cell.adjacentMines;
        cellElement.classList.add(`num-${cell.adjacentMines}`);
      }
    } else {
      cellElement.classList.add('hidden');
    }
  }

  function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => {
      time++;
      timeElement.textContent = String(time).padStart(3, '0');
    }, 1000);
  }

  function gameOver(hitX, hitY) {
    isGameOver = true;
    gameState = 'lost';
    clearInterval(timer);
    if (hitX !== undefined && hitY !== undefined) {
      board[hitX][hitY].isHit = true;
    }
    for (let i = 0; i < height; i++) {
      for (let j = 0; j < width; j++) {
        if (board[i][j].isMine) {
          board[i][j].isRevealed = true;
          updateCellDisplay(i, j);
        }
      }
    }
    updateStatusUI();
  }

  function checkWinCondition() {
    let nonMineCells = 0;
    let revealedNonMineCells = 0;

    for (let i = 0; i < height; i++) {
      for (let j = 0; j < width; j++) {
        if (!board[i][j].isMine) {
          nonMineCells++;
          if (board[i][j].isRevealed) {
            revealedNonMineCells++;
          }
        }
      }
    }

    if (nonMineCells === revealedNonMineCells) {
      isGameOver = true;
      gameState = 'won';
      clearInterval(timer);
      updateStatusUI();
    }
  }

  startGame('beginner');
});
