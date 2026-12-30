import { LifeEngine } from './engine.js';

const pg = window.Playground;

const I18N = {
  ko: {
    pageTitle: '생명 게임 (Game of Life) — Playground | hyuni.dev',
    pageDescription: '존 콘웨이의 생명 게임(Conway\'s Game of Life) 인터랙티브 웹 시뮬레이터. 글라이더 건, 펄서, R-펜토미노 프리셋과 직접 그리기, 속도·격자·경계 연결 설정을 지원합니다.',
    title: '생명 게임',
    hint: '드래그: 셀 그리기/지우기 · Space: 재생/일시정지 · S: 1세대 진행',
    genLabel: '세대',
    aliveLabel: '생존 셀',
    speedHudLabel: '속도',
    canvasAria: '생명 게임 시뮬레이션 격자',
    btnPlay: '▶ 시작',
    btnPause: '⏸ 일시정지',
    btnStep: '⏭ 1세대',
    btnRandom: '🎲 랜덤',
    btnClear: '🧹 지우기',
    presetsLabel: '패턴 프리셋',
    presetsAria: '패턴 프리셋',
    patGosperGun: '글라이더 건',
    patPulsar: '펄서',
    patRPentomino: 'R-펜토미노',
    patAcorn: '에이콘',
    patGlider: '글라이더',
    patLwss: '우주선 (LWSS)',
    patPentadecathlon: '펜타데카슬론',
    speedLabel: '진행 속도',
    speedPresetsAria: '속도 프리셋',
    gridSizeAria: '격자 크기',
    sizeSmall: '40 × 25 (큼)',
    sizeMedium: '64 × 40 (기본)',
    sizeLarge: '96 × 60 (조밀)',
    toggleWrap: '경계 연결',
    toggleGrid: '격자',
    toggleTrails: '잔상',
    guideAria: '생명 게임 가이드 및 자주 묻는 질문',
    guideTitle: '생명 게임 가이드 & 자주 묻는 질문',
    guideRulesTitle: '4가지 핵심 규칙 (B3/S23)',
    guideRule1: '과소 인구: 살아있는 셀의 이웃이 1개 이하이면 다음 세대에 죽습니다.',
    guideRule2: '생존: 살아있는 셀의 이웃이 2개 또는 3개이면 계속 살아남습니다.',
    guideRule3: '과밀 인구: 살아있는 셀의 이웃이 4개 이상이면 다음 세대에 죽습니다.',
    guideRule4: '탄생: 죽어있는 셀의 이웃이 정확히 3개이면 새 셀이 태어납니다.',
    guideControlsTitle: '조작법 및 단축키',
    guideCtrl1: '마우스/터치 드래그: 빈 칸에서 시작하면 그리기, 살아있는 칸에서 시작하면 지우기',
    guideCtrl2: 'Space: 시작/일시정지 · S 또는 . : 1세대 진행',
    guideCtrl3: 'R: 랜덤 생성 · C: 전체 지우기 · G: 격자 표시 전환',
    guideColorsTitle: '셀 색상 의미',
    guideColorsBody: '갓 태어난 셀은 민트색, 3~10세대 살아남은 셀은 블루, 오래 유지되는 안정 패턴은 바이올렛으로 표시되어 세대 흐름을 한눈에 볼 수 있습니다.',
    faq1Q: '생명 게임(Game of Life)은 어떤 규칙으로 움직이나요?',
    faq1A: '각 셀은 주변 8칸의 생존 셀 개수에 따라 결정됩니다. 생존 셀은 이웃이 2~3개면 살아남고 그 외엔 죽으며, 빈 칸은 이웃이 정확히 3개일 때 새 셀이 태어납니다(B3/S23 규칙).',
    faq2Q: '글라이더 건이나 펄서 같은 유명 패턴을 볼 수 있나요?',
    faq2A: '네. 캔버스 아래 프리셋 버튼에서 글라이더 건, 펄서, R-펜토미노, 에이콘, 글라이더, 경량 우주선(LWSS), 펜타데카슬론을 클릭해 즉시 불러올 수 있습니다.',
    faq3Q: '경계 연결(Wrap Edges) 옵션은 무엇인가요?',
    faq3A: '켜면 화면 끝으로 나간 글라이더나 패턴이 반대편 끝으로 이어지는 토러스 공간이 되고, 끄면 벽 바깥은 모두 빈 공간으로 계산됩니다.',
  },
  en: {
    pageTitle: 'Conway\'s Game of Life — Playground | hyuni.dev',
    pageDescription: 'Interactive Conway\'s Game of Life cellular automaton simulator with Gosper Glider Gun, Pulsar, R-pentomino presets, drawing, speed, grid size, and edge wrapping.',
    title: 'Game of Life',
    hint: 'Drag: Draw / Erase · Space: Play / Pause · S: Step 1 Gen',
    genLabel: 'GEN',
    aliveLabel: 'ALIVE',
    speedHudLabel: 'SPEED',
    canvasAria: 'Game of Life simulation grid',
    btnPlay: '▶ Play',
    btnPause: '⏸ Pause',
    btnStep: '⏭ Step',
    btnRandom: '🎲 Random',
    btnClear: '🧹 Clear',
    presetsLabel: 'Pattern Presets',
    presetsAria: 'Pattern presets',
    patGosperGun: 'Glider Gun',
    patPulsar: 'Pulsar',
    patRPentomino: 'R-pentomino',
    patAcorn: 'Acorn',
    patGlider: 'Glider',
    patLwss: 'LWSS',
    patPentadecathlon: 'Pentadecathlon',
    speedLabel: 'Speed',
    speedPresetsAria: 'Speed presets',
    gridSizeAria: 'Grid size',
    sizeSmall: '40 × 25 (Large)',
    sizeMedium: '64 × 40 (Default)',
    sizeLarge: '96 × 60 (Fine)',
    toggleWrap: 'Wrap Edges',
    toggleGrid: 'Grid',
    toggleTrails: 'Trails',
    guideAria: 'Game of Life guide and FAQ',
    guideTitle: 'How It Works & FAQ',
    guideRulesTitle: 'Four Core Rules (B3/S23)',
    guideRule1: 'Underpopulation: Any live cell with fewer than 2 live neighbors dies.',
    guideRule2: 'Survival: Any live cell with 2 or 3 live neighbors lives on.',
    guideRule3: 'Overpopulation: Any live cell with more than 3 live neighbors dies.',
    guideRule4: 'Reproduction: Any dead cell with exactly 3 live neighbors becomes alive.',
    guideControlsTitle: 'Controls & Shortcuts',
    guideCtrl1: 'Drag with mouse or touch to paint dead cells or erase live cells.',
    guideCtrl2: 'Space: Play / Pause · S or . : Advance 1 generation',
    guideCtrl3: 'R: Randomize · C: Clear · G: Toggle grid lines',
    guideColorsTitle: 'Cell Age Colors',
    guideColorsBody: 'Newly born cells glow mint, mid-age cells (3–10 gens) turn blue, and long-lived stable structures shift into violet so you can follow evolution at a glance.',
    faq1Q: 'What rules drive Conway\'s Game of Life?',
    faq1A: 'Each cell updates based on its 8 neighbors using B3/S23: live cells survive with 2 or 3 neighbors, and dead cells are born with exactly 3 neighbors.',
    faq2Q: 'Can I load famous patterns like the Glider Gun or Pulsar?',
    faq2A: 'Yes. Pick Gosper Glider Gun, Pulsar, R-pentomino, Acorn, Glider, LWSS, or Pentadecathlon from the presets row right below the canvas.',
    faq3Q: 'What does Wrap Edges do?',
    faq3A: 'When enabled, patterns crossing one edge emerge on the opposite side (a toroidal world). When disabled, cells beyond the border are treated as dead.',
  },
};

if (pg) {
  pg.registerI18n(I18N);
}

const t = (key, vars) => (pg ? pg.t(key, vars) : key);

const els = {
  genCount: document.getElementById('genCount'),
  aliveCount: document.getElementById('aliveCount'),
  speedReadout: document.getElementById('speedReadout'),
  canvasWrap: document.getElementById('canvasWrap'),
  canvas: document.getElementById('lifeCanvas'),
  playBtn: document.getElementById('playBtn'),
  playBtnText: document.getElementById('playBtnText'),
  stepBtn: document.getElementById('stepBtn'),
  randomBtn: document.getElementById('randomBtn'),
  clearBtn: document.getElementById('clearBtn'),
  presetBtns: Array.from(document.querySelectorAll('.gol-preset-btn[data-pattern]')),
  speedSlider: document.getElementById('speedSlider'),
  speedValue: document.getElementById('speedValue'),
  speedChips: Array.from(document.querySelectorAll('.gol-chip[data-speed]')),
  gridSizeSelect: document.getElementById('gridSizeSelect'),
  wrapToggle: document.getElementById('wrapToggle'),
  gridToggle: document.getElementById('gridToggle'),
  trailToggle: document.getElementById('trailToggle'),
};

const ctx = els.canvas.getContext('2d');
const engine = new LifeEngine(64, 40);

const state = {
  running: false,
  targetFps: 15,
  showGrid: true,
  showTrails: true,
  activePattern: 'gosperGun',
  rafId: null,
  lastFrameTime: 0,
  accumulator: 0,
  canvasWidth: 640,
  canvasHeight: 400,
  isDrawing: false,
  drawValue: 1,
  lastCol: -1,
  lastRow: -1,
};

function updateHUD() {
  els.genCount.textContent = engine.generation.toLocaleString();
  els.aliveCount.textContent = engine.population.toLocaleString();
  els.speedReadout.textContent = `${state.targetFps}/s`;
  els.speedValue.textContent = `${state.targetFps} gen/s`;
}

function updatePlayButton() {
  els.playBtn.classList.toggle('running', state.running);
  els.playBtn.setAttribute('aria-pressed', String(state.running));
  els.playBtnText.textContent = state.running ? t('btnPause') : t('btnPlay');
}

function setActivePreset(patternKey) {
  state.activePattern = patternKey;
  els.presetBtns.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.pattern === patternKey);
  });
}

function resizeCanvas() {
  const rect = els.canvasWrap.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  state.canvasWidth = Math.max(160, rect.width);
  state.canvasHeight = Math.max(100, rect.height);
  els.canvas.width = Math.round(state.canvasWidth * dpr);
  els.canvas.height = Math.round(state.canvasHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  render();
}

const resizeObserver = new ResizeObserver(resizeCanvas);
resizeObserver.observe(els.canvasWrap);

function cellColorForAge(age) {
  if (age <= 2) return '#26e0a4'; // mint newborn
  if (age <= 10) return '#3b82f6'; // blue thriving
  return '#a78bfa'; // violet stable
}

function render() {
  const w = state.canvasWidth;
  const h = state.canvasHeight;
  const cols = engine.cols;
  const rows = engine.rows;
  const cellW = w / cols;
  const cellH = h / rows;

  ctx.fillStyle = '#080b12';
  ctx.fillRect(0, 0, w, h);

  // Grid lines
  if (state.showGrid && Math.min(cellW, cellH) >= 5) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let c = 1; c < cols; c++) {
      const x = Math.round(c * cellW) + 0.5;
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    for (let r = 1; r < rows; r++) {
      const y = Math.round(r * cellH) + 0.5;
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
    ctx.stroke();
  }

  const cells = engine.cells;
  const ages = engine.ages;
  const trails = engine.trails;
  const pad = Math.min(cellW, cellH) >= 8 ? 1 : 0.4;
  const rounded = Math.min(cellW, cellH) >= 7;

  // Trails
  if (state.showTrails) {
    for (let r = 0; r < rows; r++) {
      const rowOffset = r * cols;
      const y = r * cellH + pad;
      const drawH = Math.max(1, cellH - pad * 2);
      for (let c = 0; c < cols; c++) {
        const idx = rowOffset + c;
        if (cells[idx] === 1) continue;
        const tr = trails[idx];
        if (tr > 0.03) {
          ctx.fillStyle = `rgba(99, 102, 241, ${(tr * 0.3).toFixed(3)})`;
          ctx.fillRect(c * cellW + pad, y, Math.max(1, cellW - pad * 2), drawH);
        }
      }
    }
  }

  // Alive cells batched by age bucket
  const drawW = Math.max(1, cellW - pad * 2);
  const drawH = Math.max(1, cellH - pad * 2);
  const radius = Math.min(drawW, drawH) * 0.25;

  const drawBucket = (color, predicate) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let r = 0; r < rows; r++) {
      const rowOffset = r * cols;
      const y = r * cellH + pad;
      for (let c = 0; c < cols; c++) {
        const idx = rowOffset + c;
        if (cells[idx] === 1 && predicate(ages[idx])) {
          const x = c * cellW + pad;
          if (rounded) {
            ctx.roundRect(x, y, drawW, drawH, radius);
          } else {
            ctx.rect(x, y, drawW, drawH);
          }
        }
      }
    }
    ctx.fill();
  };

  drawBucket(cellColorForAge(1), (age) => age <= 2);
  drawBucket(cellColorForAge(5), (age) => age >= 3 && age <= 10);
  drawBucket(cellColorForAge(20), (age) => age > 10);
}

function tick(now) {
  if (!state.running) {
    state.rafId = null;
    return;
  }

  const dt = Math.min(0.1, (now - state.lastFrameTime) / 1000);
  state.lastFrameTime = now;
  const stepInterval = 1 / state.targetFps;
  state.accumulator += dt;

  let stepped = false;
  let guard = 0;
  while (state.accumulator >= stepInterval && guard < 4) {
    engine.step();
    state.accumulator -= stepInterval;
    stepped = true;
    guard += 1;
  }

  if (stepped) {
    updateHUD();
    render();
  }

  state.rafId = requestAnimationFrame(tick);
}

function startSim() {
  if (state.running) return;
  state.running = true;
  state.lastFrameTime = performance.now();
  state.accumulator = 0;
  updatePlayButton();
  state.rafId = requestAnimationFrame(tick);
}

function pauseSim() {
  state.running = false;
  if (state.rafId !== null) {
    cancelAnimationFrame(state.rafId);
    state.rafId = null;
  }
  updatePlayButton();
}

function toggleSim() {
  if (state.running) pauseSim();
  else startSim();
}

function stepOnce() {
  pauseSim();
  engine.step();
  updateHUD();
  render();
}

function applySpeed(val) {
  const fps = Math.max(1, Math.min(60, Math.round(Number(val) || 15)));
  state.targetFps = fps;
  els.speedSlider.value = String(fps);
  els.speedChips.forEach((chip) => {
    chip.classList.toggle('active', Number(chip.dataset.speed) === fps);
  });
  updateHUD();
}

function pointerToCell(e) {
  const rect = els.canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const col = Math.floor((x / rect.width) * engine.cols);
  const row = Math.floor((y / rect.height) * engine.rows);
  return {
    col: Math.max(0, Math.min(engine.cols - 1, col)),
    row: Math.max(0, Math.min(engine.rows - 1, row)),
  };
}

function drawLineCells(c0, r0, c1, r1, val) {
  let dx = Math.abs(c1 - c0);
  let dy = Math.abs(r1 - r0);
  const sx = c0 < c1 ? 1 : -1;
  const sy = r0 < r1 ? 1 : -1;
  let err = dx - dy;

  let changed = false;
  while (true) {
    if (engine.setCell(c0, r0, val)) changed = true;
    if (c0 === c1 && r0 === r1) break;
    const e2 = err * 2;
    if (e2 > -dy) {
      err -= dy;
      c0 += sx;
    }
    if (e2 < dx) {
      err += dx;
      r0 += sy;
    }
  }
  return changed;
}

els.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

els.canvas.addEventListener('pointerdown', (e) => {
  if (e.button === 2) {
    state.drawValue = 0;
  } else {
    const { col, row } = pointerToCell(e);
    state.drawValue = engine.getCell(col, row) === 1 ? 0 : 1;
  }

  const { col, row } = pointerToCell(e);
  state.isDrawing = true;
  state.lastCol = col;
  state.lastRow = row;
  els.canvas.setPointerCapture(e.pointerId);

  if (engine.setCell(col, row, state.drawValue)) {
    setActivePreset('');
    updateHUD();
    render();
  }
});

els.canvas.addEventListener('pointermove', (e) => {
  if (!state.isDrawing) return;
  const { col, row } = pointerToCell(e);
  if (col === state.lastCol && row === state.lastRow) return;

  if (drawLineCells(state.lastCol, state.lastRow, col, row, state.drawValue)) {
    setActivePreset('');
    updateHUD();
    render();
  }
  state.lastCol = col;
  state.lastRow = row;
});

function stopDrawing(e) {
  if (!state.isDrawing) return;
  state.isDrawing = false;
  state.lastCol = -1;
  state.lastRow = -1;
  if (e && e.pointerId !== undefined && els.canvas.hasPointerCapture?.(e.pointerId)) {
    els.canvas.releasePointerCapture(e.pointerId);
  }
}

els.canvas.addEventListener('pointerup', stopDrawing);
els.canvas.addEventListener('pointercancel', stopDrawing);

// Controls
els.playBtn.addEventListener('click', toggleSim);
els.stepBtn.addEventListener('click', stepOnce);

els.randomBtn.addEventListener('click', () => {
  engine.randomize(0.28);
  setActivePreset('');
  updateHUD();
  render();
});

els.clearBtn.addEventListener('click', () => {
  pauseSim();
  engine.clear();
  setActivePreset('');
  updateHUD();
  render();
});

els.presetBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.pattern;
    pauseSim();
    engine.loadPattern(key);
    setActivePreset(key);
    updateHUD();
    render();
  });
});

els.speedSlider.addEventListener('input', (e) => applySpeed(e.target.value));
els.speedChips.forEach((chip) => {
  chip.addEventListener('click', () => applySpeed(chip.dataset.speed));
});

els.gridSizeSelect.addEventListener('change', () => {
  const [cols, rows] = els.gridSizeSelect.value.split('x').map(Number);
  pauseSim();
  engine.resize(cols, rows);
  if (state.activePattern) {
    engine.loadPattern(state.activePattern);
  } else {
    engine.loadPattern('gosperGun');
    setActivePreset('gosperGun');
  }
  updateHUD();
  render();
});

els.wrapToggle.addEventListener('click', () => {
  engine.wrap = !engine.wrap;
  els.wrapToggle.setAttribute('aria-pressed', String(engine.wrap));
});

els.gridToggle.addEventListener('click', () => {
  state.showGrid = !state.showGrid;
  els.gridToggle.setAttribute('aria-pressed', String(state.showGrid));
  render();
});

els.trailToggle.addEventListener('click', () => {
  state.showTrails = !state.showTrails;
  els.trailToggle.setAttribute('aria-pressed', String(state.showTrails));
  render();
});

// Keyboard shortcuts
window.addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const tag = document.activeElement?.tagName;
  if (tag === 'SELECT' || tag === 'TEXTAREA') return;
  if (tag === 'INPUT' && document.activeElement.type !== 'range') return;

  const key = e.key.toLowerCase();
  if (e.code === 'Space') {
    e.preventDefault();
    toggleSim();
  } else if (key === 's' || e.key === '.') {
    e.preventDefault();
    stepOnce();
  } else if (key === 'r') {
    e.preventDefault();
    engine.randomize(0.28);
    setActivePreset('');
    updateHUD();
    render();
  } else if (key === 'c') {
    e.preventDefault();
    pauseSim();
    engine.clear();
    setActivePreset('');
    updateHUD();
    render();
  } else if (key === 'g') {
    e.preventDefault();
    state.showGrid = !state.showGrid;
    els.gridToggle.setAttribute('aria-pressed', String(state.showGrid));
    render();
  }
});

window.addEventListener('playground:langchange', () => {
  updatePlayButton();
  updateHUD();
});

// Init with Gosper Glider Gun
engine.loadPattern('gosperGun');
setActivePreset('gosperGun');
updatePlayButton();
updateHUD();
resizeCanvas();
