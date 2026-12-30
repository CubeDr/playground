import {
  FACE_COLORS,
  FACE_TURN_SPEC,
  FACES,
  generateScrambleMoves,
  getCubieStickerIndex,
  RubiksCubeEngine,
} from './engine.js';

const pg = window.Playground;

const I18N = {
  ko: {
    pageTitle: '3D 루빅스 큐브 (Rubik\'s Cube) — Playground | hyuni.dev',
    pageDescription: '브라우저에서 바로 돌리는 인터랙티브 3D 루빅스 큐브. 마우스·터치 드래그로 360도 시점 회전, 12개 회전 버튼과 키보드 단축키, 섞기, 되돌리기, 타이머를 지원합니다.',
    title: '3D 루빅스 큐브',
    hint: '드래그: 시점 회전 · U/D/F/B/L/R: 면 회전 · Shift: 반시계 · Z: 되돌리기',
    movesLabel: '회전 수',
    timeLabel: '시간',
    statusLabel: '상태',
    statusSolved: '완성',
    statusScrambled: '섞임',
    solvedBanner: '🎉 축하합니다! 큐브를 완성했습니다!',
    btnResetView: '시점 초기화',
    btnScramble: '🔀 섞기 (20)',
    btnUndo: '↩ 되돌리기',
    btnReset: '초기화',
    turnsLabel: '면 회전 조작',
    logLabel: '회전 기록',
    logEmpty: '아직 기록이 없습니다.',
    guideAria: '3D 루빅스 큐브 가이드 및 자주 묻는 질문',
    guideTitle: '루빅스 큐브 가이드 & 자주 묻는 질문',
    guideNotationTitle: '회전 기호 안내',
    guideNot1: 'U (위·흰색) / D (아래·노랑)',
    guideNot2: 'F (앞·초록) / B (뒤·파랑)',
    guideNot3: 'L (왼쪽·주황) / R (오른쪽·빨강)',
    guideNot4: '\' (프라임): 해당 면을 반시계 방향으로 90° 회전',
    guideControlsTitle: '시점 & 단축키',
    guideCtrl1: '마우스 또는 터치 드래그로 6면을 자유롭게 둘러볼 수 있습니다.',
    guideCtrl2: 'U, D, F, B, L, R 키 입력 (Shift 조합으로 반시계)',
    guideCtrl3: 'Z 키로 최근 회전 되돌리기',
    guideTipTitle: '연습 팁',
    guideTipBody: '기본 공식 (R U R\' U\')를 6번 반복하면 큐브가 원래 상태로 돌아옵니다. 섞기 버튼을 눌러 20수 스크램블에 도전해 보세요.',
    faq1Q: 'U, D, F, B, L, R 기호는 각각 어느 면을 뜻하나요?',
    faq1A: 'U(위), D(아래), F(앞), B(뒤), L(왼쪽), R(오른쪽) 면을 의미합니다. 기호만 있으면 해당 면을 정면에서 봤을 때 시계 방향 90도, 아포스트로피(\')가 붙으면 반시계 방향 90도 회전합니다.',
    faq2Q: '타이머는 언제 시작하고 멈추나요?',
    faq2A: '섞기(Scramble) 버튼을 누른 뒤 첫 번째 회전을 입력하면 타이머가 시작되며, 모든 6면의 색상이 완성되면 자동으로 멈춥니다.',
    faq3Q: '키보드로도 큐브를 돌릴 수 있나요?',
    faq3A: '네. U, D, F, B, L, R 키로 시계 방향, Shift와 함께 누르면 반시계 방향 회전이 되며, Z 키로 직전 움직임을 되돌릴 수 있습니다.',
  },
  en: {
    pageTitle: '3D Rubik\'s Cube — Playground | hyuni.dev',
    pageDescription: 'Interactive 3D Rubik\'s Cube in your browser with drag-to-orbit camera, 12 face-turn buttons, keyboard shortcuts, 20-move scramble, undo, and solve timer.',
    title: '3D Rubik\'s Cube',
    hint: 'Drag: Orbit · U/D/F/B/L/R: Turn · Shift: Counter-clockwise · Z: Undo',
    movesLabel: 'MOVES',
    timeLabel: 'TIME',
    statusLabel: 'STATUS',
    statusSolved: 'Solved',
    statusScrambled: 'Scrambled',
    solvedBanner: '🎉 Solved! Congratulations!',
    btnResetView: 'Reset View',
    btnScramble: '🔀 Scramble (20)',
    btnUndo: '↩ Undo',
    btnReset: 'Reset',
    turnsLabel: 'Face Turns',
    logLabel: 'Move Log',
    logEmpty: 'No moves yet.',
    guideAria: '3D Rubik\'s Cube guide and FAQ',
    guideTitle: 'How It Works & FAQ',
    guideNotationTitle: 'Move Notation',
    guideNot1: 'U (Up · White) / D (Down · Yellow)',
    guideNot2: 'F (Front · Green) / B (Back · Blue)',
    guideNot3: 'L (Left · Orange) / R (Right · Red)',
    guideNot4: '\' (Prime): 90° counter-clockwise turn looking at that face',
    guideControlsTitle: 'Camera & Shortcuts',
    guideCtrl1: 'Drag with mouse or touch to orbit around all 6 faces.',
    guideCtrl2: 'Press U, D, F, B, L, R (hold Shift for prime turns).',
    guideCtrl3: 'Press Z to undo the previous turn.',
    guideTipTitle: 'Practice Tip',
    guideTipBody: 'Repeating the classic trigger (R U R\' U\') six times returns any solved cube back to solved. Hit Scramble for a fresh 20-move puzzle.',
    faq1Q: 'What do U, D, F, B, L, and R mean?',
    faq1A: 'They stand for Up, Down, Front, Back, Left, and Right. A letter turns that face 90° clockwise; adding an apostrophe (\') turns it counter-clockwise.',
    faq2Q: 'When does the timer start and stop?',
    faq2A: 'After pressing Scramble, the timer starts on your first manual move and automatically stops once every face is solved.',
    faq3Q: 'Can I turn the cube with my keyboard?',
    faq3A: 'Yes. Use U, D, F, B, L, R keys (with Shift for prime turns) and press Z to undo.',
  },
};

if (pg) {
  pg.registerI18n(I18N);
}

const t = (key, vars) => (pg ? pg.t(key, vars) : key);

const engine = new RubiksCubeEngine();

const els = {
  stage: document.getElementById('cubeStage'),
  cube: document.getElementById('cube3d'),
  pivot: document.getElementById('cubePivot'),
  movesCount: document.getElementById('movesCount'),
  timerReadout: document.getElementById('timerReadout'),
  statusReadout: document.getElementById('statusReadout'),
  solvedBanner: document.getElementById('solvedBanner'),
  resetViewBtn: document.getElementById('resetViewBtn'),
  scrambleBtn: document.getElementById('scrambleBtn'),
  undoBtn: document.getElementById('undoBtn'),
  resetBtn: document.getElementById('resetBtn'),
  moveGrid: document.getElementById('moveGrid'),
  moveLog: document.getElementById('moveLog'),
};

const stickerEls = {};
FACES.forEach((face) => {
  stickerEls[face] = Array(9).fill(null);
});

const cubies = [];
for (let x = -1; x <= 1; x += 1) {
  for (let y = -1; y <= 1; y += 1) {
    for (let z = -1; z <= 1; z += 1) {
      const cubieEl = document.createElement('div');
      cubieEl.className = 'rc-cubie';
      cubieEl.style.transform = `translate3d(calc(${x} * var(--cubie-size)), calc(${-y} * var(--cubie-size)), calc(${z} * var(--cubie-size)))`;

      for (const face of FACES) {
        const faceEl = document.createElement('div');
        faceEl.className = `rc-cubie-face rc-cubie-face-${face}`;

        const isExterior =
          (face === 'F' && z === 1) ||
          (face === 'B' && z === -1) ||
          (face === 'R' && x === 1) ||
          (face === 'L' && x === -1) ||
          (face === 'U' && y === 1) ||
          (face === 'D' && y === -1);

        if (isExterior) {
          const sticker = document.createElement('div');
          sticker.className = 'rc-sticker';
          faceEl.appendChild(sticker);
          stickerEls[face][getCubieStickerIndex(face, x, y, z)] = sticker;
        }

        cubieEl.appendChild(faceEl);
      }

      els.cube.appendChild(cubieEl);
      cubies.push({ el: cubieEl, x, y, z });
    }
  }
}

const reducedMotionQuery = window.matchMedia
  ? window.matchMedia('(prefers-reduced-motion: reduce)')
  : { matches: false };

let viewX = -26;
let viewY = -38;
let playerMoves = 0;
let scrambleActive = false;
let timerRunning = false;
let timerStart = 0;
let elapsedMs = 0;
let timerId = null;
let sessionLog = [];

let animQueue = [];
let activeAnim = null;
let animToken = 0;

function formatTime(ms) {
  const totalSec = ms / 1000;
  const mins = Math.floor(totalSec / 60);
  const secs = Math.floor(totalSec % 60);
  const tenths = Math.floor((ms % 1000) / 100);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${tenths}`;
}

function stopTimer() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
  if (timerRunning) {
    elapsedMs = performance.now() - timerStart;
    timerRunning = false;
  }
  els.timerReadout.textContent = formatTime(elapsedMs);
}

function startTimer() {
  if (timerRunning) return;
  timerRunning = true;
  timerStart = performance.now() - elapsedMs;
  timerId = setInterval(() => {
    elapsedMs = performance.now() - timerStart;
    els.timerReadout.textContent = formatTime(elapsedMs);
  }, 80);
}

function resetTimer() {
  stopTimer();
  elapsedMs = 0;
  els.timerReadout.textContent = '00:00.0';
}

function applyCamera() {
  els.cube.style.transform = `rotateX(${viewX.toFixed(1)}deg) rotateY(${viewY.toFixed(1)}deg)`;
}

function renderCube() {
  for (const face of FACES) {
    const colors = engine.state[face];
    for (let i = 0; i < 9; i += 1) {
      stickerEls[face][i].style.backgroundColor = FACE_COLORS[colors[i]];
    }
  }

  const hasPendingScramble =
    (activeAnim && activeAnim.isScramble) || animQueue.some((item) => item.isScramble);
  const solved = !hasPendingScramble && engine.isSolved();
  els.movesCount.textContent = String(playerMoves);
  els.statusReadout.textContent = t(solved ? 'statusSolved' : 'statusScrambled');
  els.statusReadout.classList.toggle('is-scrambled', !solved);

  if (sessionLog.length === 0) {
    els.moveLog.textContent = t('logEmpty');
  } else {
    els.moveLog.textContent = sessionLog.join(' ');
  }

  if (solved && scrambleActive && playerMoves > 0) {
    stopTimer();
    els.solvedBanner.hidden = false;
    scrambleActive = false;
  } else if (!solved) {
    els.solvedBanner.hidden = true;
  }
}

function returnPivotCubies() {
  els.pivot.style.transition = 'none';
  els.pivot.style.transform = '';
  while (els.pivot.firstChild) {
    els.cube.appendChild(els.pivot.firstChild);
  }
}

function clearActiveListeners() {
  if (!activeAnim) return;
  if (activeAnim.timer) {
    clearTimeout(activeAnim.timer);
    activeAnim.timer = null;
  }
  if (activeAnim.onEnd) {
    els.pivot.removeEventListener('transitionend', activeAnim.onEnd);
    activeAnim.onEnd = null;
  }
}

function cancelAllAnimations() {
  animToken += 1;
  clearActiveListeners();
  activeAnim = null;
  animQueue = [];
  returnPivotCubies();
}

function flushScrambleAnimations() {
  if (!(activeAnim && activeAnim.isScramble) && !animQueue.some((item) => item.isScramble)) {
    return;
  }
  animToken += 1;
  const commits = [];
  if (activeAnim) {
    clearActiveListeners();
    if (activeAnim.isScramble) {
      commits.push(activeAnim.commit);
    } else {
      commits.push(activeAnim.commit);
    }
    activeAnim = null;
  }
  returnPivotCubies();

  const remaining = [];
  for (const item of animQueue) {
    if (item.isScramble) {
      commits.push(item.commit);
    } else {
      remaining.push(item);
    }
  }
  animQueue = remaining;

  for (const fn of commits) {
    fn({ skipRender: true });
  }
  renderCube();
}

function pumpAnimationQueue() {
  if (activeAnim || animQueue.length === 0) return;

  const task = animQueue.shift();
  const spec = FACE_TURN_SPEC[task.face];
  if (!spec) {
    task.commit();
    pumpAnimationQueue();
    return;
  }

  const effectiveDuration = reducedMotionQuery.matches ? 0 : task.duration;
  if (effectiveDuration <= 0) {
    task.commit();
    pumpAnimationQueue();
    return;
  }

  const token = animToken;
  const current = { ...task, timer: null, onEnd: null, finished: false };
  activeAnim = current;

  const finish = () => {
    if (current.finished || token !== animToken) return;
    current.finished = true;
    clearActiveListeners();
    returnPivotCubies();
    activeAnim = null;
    current.commit();
    pumpAnimationQueue();
  };

  els.pivot.style.transition = 'none';
  els.pivot.style.transform = '';

  for (const c of cubies) {
    if (c[spec.layerAxis] === spec.layerVal) {
      els.pivot.appendChild(c.el);
    }
  }

  void els.pivot.offsetWidth;

  current.onEnd = (e) => {
    if (e.target === els.pivot && e.propertyName === 'transform') {
      finish();
    }
  };
  els.pivot.addEventListener('transitionend', current.onEnd);
  current.timer = setTimeout(finish, effectiveDuration + 60);

  const deg = task.dir * spec.cwDeg;
  els.pivot.style.transition = `transform ${effectiveDuration}ms cubic-bezier(0.22, 1, 0.36, 1)`;
  els.pivot.style.transform = `rotate${spec.axis}(${deg}deg)`;
}

function enqueueTurn(task) {
  animQueue.push(task);
  pumpAnimationQueue();
}

function parseNotation(notation) {
  const trimmed = String(notation || '').trim();
  if (!trimmed) return null;
  const face = trimmed[0].toUpperCase();
  if (!FACE_TURN_SPEC[face]) return null;
  return {
    notation: trimmed,
    face,
    dir: trimmed.endsWith("'") ? -1 : 1,
  };
}

function performMove(notation) {
  const parsed = parseNotation(notation);
  if (!parsed) return;

  flushScrambleAnimations();

  if (scrambleActive && !timerRunning) {
    startTimer();
  }

  const duration = activeAnim || animQueue.length > 0 ? 120 : 210;
  enqueueTurn({
    face: parsed.face,
    dir: parsed.dir,
    duration,
    isScramble: false,
    commit: ({ skipRender = false } = {}) => {
      if (engine.applyMove(parsed.notation)) {
        playerMoves += 1;
        sessionLog.push(parsed.notation);
      }
      if (!skipRender) {
        renderCube();
      }
    },
  });
}

function handleScramble() {
  cancelAllAnimations();
  resetTimer();
  engine.reset();
  playerMoves = 0;
  sessionLog = [];
  scrambleActive = true;
  els.solvedBanner.hidden = true;

  const moves = generateScrambleMoves(20);
  // Ensure the final scrambled state is never solved.
  const previewEngine = new RubiksCubeEngine();
  for (const m of moves) {
    previewEngine.applyMove(m);
  }
  if (previewEngine.isSolved()) {
    moves.push('R');
  }

  for (const notation of moves) {
    const parsed = parseNotation(notation);
    enqueueTurn({
      face: parsed.face,
      dir: parsed.dir,
      duration: 55,
      isScramble: true,
      commit: ({ skipRender = false } = {}) => {
        engine.applyMove(parsed.notation);
        if (!skipRender) {
          renderCube();
        }
      },
    });
  }
  renderCube();
}

function handleUndo() {
  flushScrambleAnimations();

  const history = engine.getMoves();
  const pendingPlayerCount = animQueue.filter((item) => !item.isScramble).length +
    (activeAnim && !activeAnim.isScramble ? 1 : 0);

  if (pendingPlayerCount > 0) {
    // Let pending move settle synchronously so undo targets the exact latest move.
    animToken += 1;
    clearActiveListeners();
    const pendingCommits = [];
    if (activeAnim) {
      pendingCommits.push(activeAnim.commit);
      activeAnim = null;
    }
    returnPivotCubies();
    for (const item of animQueue) {
      pendingCommits.push(item.commit);
    }
    animQueue = [];
    for (const fn of pendingCommits) {
      fn({ skipRender: true });
    }
    renderCube();
  }

  const latestHistory = engine.getMoves();
  const last = latestHistory[latestHistory.length - 1];
  if (!last || sessionLog.length === 0) return;

  const parsed = parseNotation(last);
  if (!parsed) return;

  enqueueTurn({
    face: parsed.face,
    dir: -parsed.dir,
    duration: 180,
    isScramble: false,
    commit: ({ skipRender = false } = {}) => {
      const undone = engine.undo();
      if (undone && sessionLog.length > 0) {
        sessionLog.pop();
        playerMoves = Math.max(0, playerMoves - 1);
      }
      if (!skipRender) {
        renderCube();
      }
    },
  });
}

function handleReset() {
  cancelAllAnimations();
  resetTimer();
  engine.reset();
  playerMoves = 0;
  sessionLog = [];
  scrambleActive = false;
  els.solvedBanner.hidden = true;
  renderCube();
}

// Orbit drag
let dragging = false;
let lastX = 0;
let lastY = 0;

els.stage.addEventListener('pointerdown', (e) => {
  if (e.target.closest('button')) return;
  dragging = true;
  lastX = e.clientX;
  lastY = e.clientY;
  els.stage.classList.add('dragging');
  els.stage.setPointerCapture(e.pointerId);
});

els.stage.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const dx = e.clientX - lastX;
  const dy = e.clientY - lastY;
  lastX = e.clientX;
  lastY = e.clientY;
  viewY += dx * 0.55;
  viewX = Math.max(-85, Math.min(85, viewX - dy * 0.55));
  applyCamera();
});

function stopDrag() {
  dragging = false;
  els.stage.classList.remove('dragging');
}

els.stage.addEventListener('pointerup', stopDrag);
els.stage.addEventListener('pointercancel', stopDrag);

els.resetViewBtn.addEventListener('click', () => {
  viewX = -26;
  viewY = -38;
  applyCamera();
});

els.scrambleBtn.addEventListener('click', handleScramble);
els.undoBtn.addEventListener('click', handleUndo);
els.resetBtn.addEventListener('click', handleReset);

els.moveGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-move]');
  if (!btn) return;
  performMove(btn.dataset.move);
});

window.addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const tag = e.target && e.target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

  const key = e.key.toUpperCase();
  if (FACES.includes(key)) {
    e.preventDefault();
    performMove(e.shiftKey ? `${key}'` : key);
  } else if (key === 'Z') {
    e.preventDefault();
    handleUndo();
  }
});

window.addEventListener('playground:langchange', () => {
  renderCube();
});

applyCamera();
renderCube();
