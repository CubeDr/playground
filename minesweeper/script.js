document.addEventListener('DOMContentLoaded', () => {
  const pg = window.Playground;

  if (pg) {
    pg.registerI18n({
      ko: {
        pageTitle: '지뢰 찾기 (Minesweeper) — Playground | hyuni.dev',
        pageDescription: '초급(9×9), 중급(16×16), 고급(30×16) 난이도와 휠클릭 주변 자동 열기를 지원하는 다크 테마 웹 지뢰 찾기 게임.',
        title: '지뢰 찾기',
        hint: '좌클릭: 열기 · 우클릭/길게 누르기: 깃발 · 숫자 클릭/휠클릭: 주변 열기',
        difficultyAriaLabel: '난이도 선택',
        modeAriaLabel: '입력 모드 선택',
        modeReveal: '⛏️ 열기',
        modeFlag: '🚩 깃발',
        bestTimeEmpty: '🏆 최고 기록: --',
        bestTimeValue: '🏆 최고 기록: {time}초',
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
        winMessageRecord: '🏆 신기록 달성! {time}초 만에 모든 지뢰를 피했습니다!',
        loseMessage: '💥 지뢰를 밟았습니다! 다시 도전해 보세요.',
        guideAriaLabel: '지뢰 찾기 가이드 및 자주 묻는 질문',
        guideTitle: '지뢰 찾기 가이드 & 자주 묻는 질문',
        guideRulesTitle: '기본 규칙',
        guideRulesBody: '모든 안전한 칸을 열면 승리합니다. 열린 칸의 숫자는 인접한 8칸 안에 숨겨진 지뢰의 개수를 뜻합니다. 지뢰로 의심되는 칸에 깃발을 꽂아 표시해 두세요.',
        guideControlsTitle: 'PC · 모바일 조작법',
        guideControls1: 'PC: 좌클릭(열기) · 우클릭(깃발) · 휠클릭 또는 열린 숫자 클릭(주변 자동 열기)',
        guideControls2: '모바일: 상단 열기/깃발 전환 버튼 사용 또는 닫힌 칸을 길게 눌러(0.4초) 깃발 토글',
        guideLevelsTitle: '난이도 안내',
        guideLevel1: '초급: 9×9 보드 · 지뢰 10개',
        guideLevel2: '중급: 16×16 보드 · 지뢰 40개',
        guideLevel3: '고급: 30×16 보드 · 지뢰 75개',
        faq1Q: '모바일에서 깃발은 어떻게 꽂나요?',
        faq1A: '보드 위의 \'깃발\' 모드로 전환해 탭하거나, 닫힌 칸을 약 0.4초간 길게 눌러 깃발을 꽂고 해제할 수 있습니다.',
        faq2Q: '숫자 주변을 한 번에 열 수 있나요?',
        faq2A: '숫자와 같은 개수의 깃발을 주변에 꽂은 뒤 PC에서는 휠클릭(또는 클릭), 모바일에서는 해당 숫자 칸을 탭하면 남은 칸이 자동으로 열립니다.',
        faq3Q: '최고 기록은 어디에 저장되나요?',
        faq3A: '난이도별(초급·중급·고급) 최고 기록은 브라우저 localStorage에만 저장되며 서버로 전송되지 않습니다.',
      },
      en: {
        pageTitle: 'Minesweeper — Playground | hyuni.dev',
        pageDescription: 'Dark-theme web Minesweeper featuring Beginner (9×9), Intermediate (16×16), and Advanced (30×16) boards with middle-click chord reveal.',
        title: 'Minesweeper',
        hint: 'Click: Reveal · Right-click / Long-press: Flag · Click number / Middle-click: Chord',
        difficultyAriaLabel: 'Difficulty',
        modeAriaLabel: 'Input mode',
        modeReveal: '⛏️ Reveal',
        modeFlag: '🚩 Flag',
        bestTimeEmpty: '🏆 Best: --',
        bestTimeValue: '🏆 Best: {time}s',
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
        winMessageRecord: '🏆 New Best! You win in {time} seconds!',
        loseMessage: '💥 Game Over! You hit a mine.',
        guideAriaLabel: 'Minesweeper guide and FAQ',
        guideTitle: 'How to Play & FAQ',
        guideRulesTitle: 'Rules',
        guideRulesBody: 'Reveal every safe cell to win. Each number tells you how many mines are hidden in the 8 surrounding cells. Place flags on suspected mines to stay safe.',
        guideControlsTitle: 'Desktop & Mobile Controls',
        guideControls1: 'Desktop: Left-click (Reveal) · Right-click (Flag) · Middle-click or click revealed number (Chord)',
        guideControls2: 'Mobile: Switch between Reveal/Flag buttons or long-press a hidden cell (~0.4s) to toggle a flag',
        guideLevelsTitle: 'Difficulties',
        guideLevel1: 'Beginner: 9×9 board · 10 mines',
        guideLevel2: 'Intermediate: 16×16 board · 40 mines',
        guideLevel3: 'Advanced: 30×16 board · 75 mines',
        faq1Q: 'How do I place flags on mobile?',
        faq1A: 'Switch to the Flag toggle above the board and tap, or long-press a hidden cell for ~0.4 seconds to toggle a flag.',
        faq2Q: 'Can I open surrounding safe cells at once?',
        faq2A: 'Yes. Once matching flags surround a revealed number, middle-click (or simply tap/click) the number to chord-reveal remaining neighbors.',
        faq3Q: 'Where are my best times stored?',
        faq3A: 'Best times for Beginner, Intermediate, and Advanced are stored locally in your browser localStorage and never sent to a server.',
      },
    });
  }

  const t = (key, vars) => (pg ? pg.t(key, vars) : key);

  const BEST_TIME_KEY = 'playground-minesweeper-best';

  let board = [];
  let mines = 10;
  let minesLeft = mines;
  let time = 0;
  let timer;
  let isGameStarted = false;
  let isGameOver = false;
  let isNewRecord = false;
  let inputMode = 'reveal'; // 'reveal' | 'flag'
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
  const modeRevealBtn = document.getElementById('mode-reveal');
  const modeFlagBtn = document.getElementById('mode-flag');
  const bestTimeBadge = document.getElementById('best-time-badge');

  function loadBestTimes() {
    try {
      const raw = window.localStorage.getItem(BEST_TIME_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveBestTime(level, seconds) {
    const scores = loadBestTimes();
    const prev = scores[level];
    if (typeof prev !== 'number' || seconds < prev) {
      scores[level] = seconds;
      try {
        window.localStorage.setItem(BEST_TIME_KEY, JSON.stringify(scores));
      } catch {
        // Ignore storage errors
      }
      return true;
    }
    return false;
  }

  function updateBestTimeUI() {
    if (!bestTimeBadge) return;
    const best = loadBestTimes()[currentLevel];
    if (typeof best === 'number') {
      bestTimeBadge.textContent = t('bestTimeValue', { time: best });
    } else {
      bestTimeBadge.textContent = t('bestTimeEmpty');
    }
  }

  function setInputMode(mode) {
    inputMode = mode === 'flag' ? 'flag' : 'reveal';
    if (modeRevealBtn) {
      const active = inputMode === 'reveal';
      modeRevealBtn.classList.toggle('active', active);
      modeRevealBtn.setAttribute('aria-pressed', String(active));
    }
    if (modeFlagBtn) {
      const active = inputMode === 'flag';
      modeFlagBtn.classList.toggle('active', active);
      modeFlagBtn.setAttribute('aria-pressed', String(active));
    }
  }

  if (modeRevealBtn) modeRevealBtn.addEventListener('click', () => setInputMode('reveal'));
  if (modeFlagBtn) modeFlagBtn.addEventListener('click', () => setInputMode('flag'));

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
      resultMessage.textContent = t(isNewRecord ? 'winMessageRecord' : 'winMessage', { time });
    } else if (gameState === 'lost') {
      statusIcon.textContent = '💥';
      statusText.textContent = t('statusLost');
      resultBanner.hidden = false;
      resultBanner.className = 'ms-result-banner lose';
      resultMessage.textContent = t('loseMessage');
    }
    updateBestTimeUI();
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
    isNewRecord = false;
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

        let longPressTimer = null;
        let longPressTriggered = false;
        let touchStartX = 0;
        let touchStartY = 0;

        const clearLongPress = () => {
          if (longPressTimer !== null) {
            clearTimeout(longPressTimer);
            longPressTimer = null;
          }
        };

        cellElement.addEventListener(
          'touchstart',
          (e) => {
            if (e.touches.length !== 1) return;
            longPressTriggered = false;
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
            if (!isGameOver && !board[i][j].isRevealed) {
              longPressTimer = setTimeout(() => {
                longPressTimer = null;
                longPressTriggered = true;
                handleRightClick(i, j);
                if (typeof navigator.vibrate === 'function') {
                  navigator.vibrate(15);
                }
              }, 420);
            }
          },
          { passive: true }
        );

        cellElement.addEventListener(
          'touchmove',
          (e) => {
            if (longPressTimer === null || e.touches.length !== 1) return;
            const dx = Math.abs(e.touches[0].clientX - touchStartX);
            const dy = Math.abs(e.touches[0].clientY - touchStartY);
            if (dx > 10 || dy > 10) clearLongPress();
          },
          { passive: true }
        );

        cellElement.addEventListener('touchend', clearLongPress);
        cellElement.addEventListener('touchcancel', clearLongPress);

        cellElement.addEventListener('click', () => {
          if (longPressTriggered) {
            longPressTriggered = false;
            return;
          }
          handleClick(i, j);
        });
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
    const cell = board[x][y];
    if (cell.isRevealed) {
      if (cell.adjacentMines > 0) {
        handleWheelClick(x, y);
      }
      return;
    }
    if (inputMode === 'flag') {
      handleRightClick(x, y);
      return;
    }
    beginPlayIfNeeded();
    if (cell.isFlagged) return;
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
      isNewRecord = saveBestTime(currentLevel, time);
      updateStatusUI();
    }
  }

  startGame('beginner');
});
