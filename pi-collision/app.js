import { clampMass, formatMassLabel, PiCollisionEngine } from './engine.js';

const pg = window.Playground;

const I18N = {
  ko: {
    pageTitle: '파이 충돌 시뮬레이터 (Pi Collision) — Playground | hyuni.dev',
    pageDescription: '3Blue1Brown 영상으로 유명한 탄성 충돌 원주율(π) 계산 시뮬레이터. 질량비 1:100ⁿ에서 충돌 횟수가 3, 31, 314, 3141...로 π의 자릿수와 정확히 일치하는 과정을 위상 공간 원과 함께 확인하세요.',
    title: '파이 충돌 시뮬레이터',
    hint: 'Space: 재생/일시정지 · R: 초기화 · 마찰 없는 완전 탄성 충돌',
    collisionsLabel: '충돌 횟수',
    massRatioLabel: '질량비 (m₁ : m₂)',
    statusLabel: '상태',
    statusReady: '준비',
    statusRunning: '충돌 중',
    statusPaused: '일시정지',
    statusDone: '완료',
    canvasAria: '파이 충돌 물리 시뮬레이션 캔버스',
    splitLabel: '블록 / 벽',
    btnPlay: '▶ 시작',
    btnPause: '⏸ 일시정지',
    btnReset: '↺ 초기화',
    toggleSound: '🔊 소리',
    togglePhase: '📐 위상 공간',
    massControlLabel: '큰 블록 질량 (m₂)',
    massInputAria: '큰 블록 질량 직접 입력',
    massSliderAria: '큰 블록 질량 로그 슬라이더',
    massPresetsAria: '빠른 질량 선택',
    btnApply: '적용',
    speedLabel: '재생 배속',
    speedAria: '배속 프리셋',
    phaseTitle: '위상 공간',
    guideAria: '파이 충돌 시뮬레이터 가이드 및 자주 묻는 질문',
    guideTitle: '원리 가이드 & 자주 묻는 질문',
    guidePhysicsTitle: '물리 설정',
    guidePhysicsBody: '마찰과 공기 저항이 없는 바닥에 벽과 두 블록(m₁ = 1, m₂ = 100ⁿ⁻¹)을 놓습니다. 모든 충돌은 운동량과 운동 에너지가 보존되는 완전 탄성 충돌입니다.',
    guidePhaseTitle: '위상 공간 원',
    guidePhaseBody: '캔버스 우측 상단 원의 x축은 √m₂·v₂, y축은 √m₁·v₁입니다. 에너지 보존 덕분에 상태 점이 항상 원 위를 움직이며 일정한 각도로 반사해 π가 등장합니다.',
    guideEventTitle: '이벤트 기반 정밀 엔진',
    guideEventBody: '프레임 단위로 이동하면 수만~수백만 번의 충돌을 놓칩니다. 대신 다음 충돌 시각(dt)을 수식으로 정확히 계산해 단 한 번의 누락 없이 집계합니다.',
    faq1Q: '왜 두 블록의 충돌 횟수가 원주율(π)의 자릿수가 되나요?',
    faq1A: '운동 에너지 보존식을 (√m₂·v₂, √m₁·v₁) 좌표로 그리면 반지름이 일정한 원이 됩니다. 각 충돌은 이 원 위에서 일정한 각도 θ = arctan(√(m₁/m₂))만큼 반사하는 것과 같아 전체 반사 횟수가 π/θ ≈ √(m₂/m₁)·π로 수렴합니다.',
    faq2Q: '수백만 번의 충돌을 어떻게 하나도 놓치지 않고 세나요?',
    faq2A: '매 프레임 이동 후 겹침을 검사하는 대신, 다음 벽 충돌 시각과 블록 충돌 시각을 해석적으로 계산하는 이벤트 기반(event-driven) 방식을 사용해 7자리(3,141,592회)까지 정확하게 셉니다.',
    faq3Q: 'm₂ = 10¹²로 설정하면 왜 중간에 잠깐 속도가 느려 보이나요?',
    faq3A: '수백만 번의 충돌이 매우 짧은 순간에 몰려 있어 브라우저 화면이 멈추지 않도록 한 프레임당 최대 25만 건씩 분할 계산합니다.',
  },
  en: {
    pageTitle: 'Pi Collision Simulator — Playground | hyuni.dev',
    pageDescription: 'Interactive elastic collision simulator inspired by 3Blue1Brown. Watch mass ratios of 1:100ⁿ count out the digits of π (3, 31, 314, 3141...) with an exact event-driven engine and phase-space circle.',
    title: 'Pi Collision Simulator',
    hint: 'Space: Play / Pause · R: Reset · Frictionless elastic collisions',
    collisionsLabel: 'COLLISIONS',
    massRatioLabel: 'MASS RATIO (m₁ : m₂)',
    statusLabel: 'STATUS',
    statusReady: 'Ready',
    statusRunning: 'Running',
    statusPaused: 'Paused',
    statusDone: 'Done',
    canvasAria: 'Pi elastic collision physics simulation canvas',
    splitLabel: 'Block / Wall',
    btnPlay: '▶ Start',
    btnPause: '⏸ Pause',
    btnReset: '↺ Reset',
    toggleSound: '🔊 Sound',
    togglePhase: '📐 Phase Space',
    massControlLabel: 'Large Block Mass (m₂)',
    massInputAria: 'Enter large block mass',
    massSliderAria: 'Logarithmic large block mass slider',
    massPresetsAria: 'Quick mass presets',
    btnApply: 'Apply',
    speedLabel: 'Playback Speed',
    speedAria: 'Speed presets',
    phaseTitle: 'Phase Space',
    guideAria: 'Pi Collision Simulator guide and FAQ',
    guideTitle: 'How It Works & FAQ',
    guidePhysicsTitle: 'Physics Setup',
    guidePhysicsBody: 'Two blocks (m₁ = 1, m₂ = 100ⁿ⁻¹) slide on a frictionless track beside an immovable wall. Every collision conserves both momentum and kinetic energy.',
    guidePhaseTitle: 'Phase-Space Circle',
    guidePhaseBody: 'Plotting (√m₂·v₂, √m₁·v₁) maps constant energy to a circle. Each bounce reflects at angle θ = arctan(√(m₁/m₂)), producing roughly π/θ collisions.',
    guideEventTitle: 'Event-Driven Precision',
    guideEventBody: 'Naive frame stepping misses fast collisions. Predicting the exact analytical time (dt) of the next wall or block impact guarantees zero missed counts.',
    faq1Q: 'Why does the collision count spell out the digits of π?',
    faq1A: 'Energy conservation forms a circle in scaled velocity coordinates (√m₂·v₂, √m₁·v₁). Each collision advances around the circle by angle θ = arctan(√(m₁/m₂)), yielding ≈ π/θ total collisions.',
    faq2Q: 'How are millions of collisions counted without missing any?',
    faq2A: 'Instead of stepping by fixed frames and checking overlaps, the engine solves exact analytical impact times for both wall and block collisions up to 7 digits (3,141,592 hits).',
    faq3Q: 'Why does m₂ = 10¹² slow down briefly at peak impact?',
    faq3A: 'Millions of bounces cluster into a tiny instant. The loop caps work to 250,000 events per frame so the browser stays responsive while counting every single hit.',
  },
};

if (pg) {
  pg.registerI18n(I18N);
}

const t = (key, vars) => (pg ? pg.t(key, vars) : key);

const els = {
  wrap: document.getElementById('canvasWrap'),
  canvas: document.getElementById('piCanvas'),
  collisionCount: document.getElementById('collisionCount'),
  massRatioReadout: document.getElementById('massRatioReadout'),
  statusReadout: document.getElementById('statusReadout'),
  v1Readout: document.getElementById('v1Readout'),
  v2Readout: document.getElementById('v2Readout'),
  splitReadout: document.getElementById('splitReadout'),
  playBtn: document.getElementById('playBtn'),
  playBtnText: document.getElementById('playBtnText'),
  resetBtn: document.getElementById('resetBtn'),
  soundToggle: document.getElementById('soundToggle'),
  phaseToggle: document.getElementById('phaseToggle'),
  massForm: document.getElementById('massForm'),
  massInput: document.getElementById('massInput'),
  massSlider: document.getElementById('massSlider'),
  massPresets: document.getElementById('massPresets'),
  speedSlider: document.getElementById('speedSlider'),
  speedValue: document.getElementById('speedValue'),
  speedChips: document.getElementById('speedChips'),
};

const ctx = els.canvas.getContext('2d');
const engine = new PiCollisionEngine({ mass2: 10000 });

let running = false;
let speed = 1;
let soundEnabled = true;
let showPhase = true;
let rafId = null;
let lastFrameTime = 0;

let wallFlash = 0;
let boxFlash = 0;
let ripples = [];

// Web Audio percussive clack synthesizer (lazy init on user gesture, rate-limited)
let audioCtx = null;
let lastClackTime = 0;

function ensureAudioCtx() {
  if (!soundEnabled) return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playClack(type = 'box') {
  if (!soundEnabled || !audioCtx || audioCtx.state !== 'running') return;
  const now = performance.now();
  if (now - lastClackTime < 35) return;
  lastClackTime = now;

  const t0 = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = type === 'wall' ? 'triangle' : 'square';
  const baseFreq = type === 'wall' ? 520 : 880;
  osc.frequency.setValueAtTime(baseFreq, t0);
  osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.42, t0 + 0.032);

  gain.gain.setValueAtTime(type === 'wall' ? 0.08 : 0.06, t0);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.038);

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(t0);
  osc.stop(t0 + 0.042);
}

function syncCanvasSize() {
  const rect = els.wrap.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(240, Math.round(rect.width * dpr));
  const h = Math.max(180, Math.round(rect.height * dpr));
  if (els.canvas.width !== w || els.canvas.height !== h) {
    els.canvas.width = w;
    els.canvas.height = h;
  }
  return { w, h, dpr };
}

function formatMassRatio(mass) {
  const formatted = Number.isInteger(mass)
    ? mass.toLocaleString()
    : Number(mass.toFixed(2)).toLocaleString();
  return `1 : ${formatted}`;
}

function updateHud() {
  els.collisionCount.textContent = engine.collisions.toLocaleString();
  els.collisionCount.classList.toggle('is-done', engine.done);
  els.massRatioReadout.textContent = formatMassRatio(engine.m2);

  let statusKey = 'statusReady';
  if (engine.done) statusKey = 'statusDone';
  else if (running) statusKey = 'statusRunning';
  else if (engine.time > 0) statusKey = 'statusPaused';

  els.statusReadout.textContent = t(statusKey);
  els.statusReadout.classList.toggle('is-running', running && !engine.done);
  els.statusReadout.classList.toggle('is-done', engine.done);

  els.v1Readout.textContent = engine.v1.toFixed(2);
  els.v2Readout.textContent = engine.v2.toFixed(2);
  els.splitReadout.textContent = `${engine.boxCollisions.toLocaleString()} / ${engine.wallCollisions.toLocaleString()}`;

  els.playBtn.classList.toggle('running', running);
  els.playBtn.setAttribute('aria-pressed', String(running));
  els.playBtnText.textContent = t(running ? 'btnPause' : 'btnPlay');
  els.soundToggle.setAttribute('aria-pressed', String(soundEnabled));
  els.phaseToggle.setAttribute('aria-pressed', String(showPhase));

  els.speedValue.textContent = `${speed.toFixed(2)}×`;
  els.speedSlider.value = String(Math.log10(speed));
  els.speedChips.querySelectorAll('.pi-speed-chip').forEach((btn) => {
    btn.classList.toggle('active', Math.abs(Number(btn.dataset.speed) - speed) < 0.001);
  });

  if (document.activeElement !== els.massInput) {
    els.massInput.value = String(engine.m2);
  }
  els.massSlider.value = String(Math.round(Math.log10(engine.m2)));
  els.massPresets.querySelectorAll('.pi-chip').forEach((btn) => {
    const presetMass = Number(btn.dataset.mass);
    const isMatch = Math.abs(presetMass - engine.m2) / Math.max(1, presetMass) < 1e-9;
    btn.classList.toggle('active', isMatch);
  });
}

function drawPhaseSpace(w, h, dpr) {
  const pad = 16 * dpr;
  const boxSize = Math.min(w * 0.27, h * 0.44, 210 * dpr);
  if (boxSize < 88 * dpr) return;

  const bx = w - boxSize - pad;
  const by = pad;
  const cx = bx + boxSize * 0.5;
  const cy = by + boxSize * 0.54;
  const radius = boxSize * 0.34;

  ctx.save();
  ctx.fillStyle = 'rgba(11, 15, 25, 0.82)';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 1.2 * dpr;
  ctx.beginPath();
  ctx.roundRect(bx, by, boxSize, boxSize, 12 * dpr);
  ctx.fill();
  ctx.stroke();

  // Title
  ctx.fillStyle = '#94a3b8';
  ctx.font = `600 ${Math.max(9, Math.round(10 * dpr))}px "JetBrains Mono", monospace`;
  ctx.textAlign = 'left';
  ctx.fillText(t('phaseTitle'), bx + 10 * dpr, by + 16 * dpr);

  // Axes
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
  ctx.lineWidth = 1 * dpr;
  ctx.beginPath();
  ctx.moveTo(cx - radius - 8 * dpr, cy);
  ctx.lineTo(cx + radius + 8 * dpr, cy);
  ctx.moveTo(cx, cy - radius - 8 * dpr);
  ctx.lineTo(cx, cy + radius + 8 * dpr);
  ctx.stroke();

  // Energy circle
  ctx.strokeStyle = 'rgba(96, 165, 250, 0.38)';
  ctx.lineWidth = 1.5 * dpr;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();

  // Chord trail
  if (engine.phasePoints.length > 1) {
    const n = engine.phasePoints.length;
    const chordAlpha = n > 120 ? 0.24 : n > 40 ? 0.45 : 0.72;
    ctx.strokeStyle = `rgba(34, 211, 238, ${chordAlpha})`;
    ctx.lineWidth = (n > 120 ? 0.8 : 1.2) * dpr;
    ctx.beginPath();
    engine.phasePoints.forEach((pt, idx) => {
      const px = cx + pt.x * radius;
      const py = cy - pt.y * radius;
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();
  }

  // Current point
  const cur = engine.getPhasePoint();
  const cpx = cx + cur.x * radius;
  const cpy = cy - cur.y * radius;
  ctx.fillStyle = engine.done ? '#34d399' : '#22d3ee';
  ctx.beginPath();
  ctx.arc(cpx, cpy, 3.6 * dpr, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function draw() {
  const { w, h, dpr } = syncCanvasSize();
  ctx.clearRect(0, 0, w, h);

  // Subtle background gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
  bgGrad.addColorStop(0, '#0a0f1d');
  bgGrad.addColorStop(1, '#0d1424');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  const wallWidth = Math.max(22 * dpr, w * 0.04);
  const floorY = h - Math.max(46 * dpr, h * 0.16);
  const worldSpan = 14.5;
  const scale = (w - wallWidth - 20 * dpr) / worldSpan;

  const worldToScreenX = (x) => wallWidth + x * scale;

  // Floor subtle grid ruler
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
  ctx.lineWidth = 1 * dpr;
  for (let gx = 0; gx <= Math.ceil(worldSpan); gx += 1) {
    const sx = worldToScreenX(gx);
    ctx.beginPath();
    ctx.moveTo(sx, floorY);
    ctx.lineTo(sx, floorY + (gx % 5 === 0 ? 12 * dpr : 6 * dpr));
    ctx.stroke();
  }

  // Floor line
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.38)';
  ctx.lineWidth = 2 * dpr;
  ctx.beginPath();
  ctx.moveTo(wallWidth, floorY);
  ctx.lineTo(w, floorY);
  ctx.stroke();

  // Floor tint
  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.fillRect(0, floorY, w, h - floorY);

  // Left metallic wall
  const wallGrad = ctx.createLinearGradient(0, 0, wallWidth, 0);
  wallGrad.addColorStop(0, '#1e293b');
  wallGrad.addColorStop(1, wallFlash > 0.02 ? `rgba(56, 189, 248, ${0.45 + wallFlash * 0.55})` : '#334155');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, wallWidth, floorY);

  // Wall diagonal stripes
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, wallWidth, floorY);
  ctx.clip();
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.45)';
  ctx.lineWidth = 2 * dpr;
  const step = 12 * dpr;
  for (let y = -wallWidth; y < floorY + wallWidth; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(wallWidth, y + wallWidth);
    ctx.stroke();
  }
  ctx.restore();

  // Block dimensions
  const b1W = engine.w1 * scale;
  const b1H = engine.w1 * scale;
  const b1X = worldToScreenX(engine.x1 - engine.w1 * 0.5);
  const b1Y = floorY - b1H;

  const b2W = engine.w2 * scale;
  const b2H = engine.w2 * scale;
  const b2X = worldToScreenX(engine.x2 - engine.w2 * 0.5);
  const b2Y = floorY - b2H;

  // Shockwave ripples
  ripples.forEach((r) => {
    ctx.save();
    ctx.strokeStyle = r.color.replace('ALPHA', r.alpha.toFixed(3));
    ctx.lineWidth = 2.2 * dpr;
    ctx.beginPath();
    ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  });

  // Draw small block (m1 = 1)
  ctx.save();
  const g1 = ctx.createLinearGradient(b1X, b1Y, b1X + b1W, b1Y + b1H);
  g1.addColorStop(0, boxFlash > 0.05 || wallFlash > 0.05 ? '#a5f3fc' : '#22d3ee');
  g1.addColorStop(1, '#0284c7');
  ctx.fillStyle = g1;
  ctx.strokeStyle = '#7dd3fc';
  ctx.lineWidth = 1.6 * dpr;
  ctx.beginPath();
  ctx.roundRect(b1X, b1Y, b1W, b1H, 6 * dpr);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#082f49';
  ctx.font = `700 ${Math.max(10, Math.round(b1W * 0.28))}px "JetBrains Mono", monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('1', b1X + b1W * 0.5, b1Y + b1H * 0.52);
  ctx.restore();

  // Draw large block (m2)
  ctx.save();
  const g2 = ctx.createLinearGradient(b2X, b2Y, b2X + b2W, b2Y + b2H);
  g2.addColorStop(0, boxFlash > 0.05 ? '#c4b5fd' : '#8b5cf6');
  g2.addColorStop(1, '#4f46e5');
  ctx.fillStyle = g2;
  ctx.strokeStyle = '#a78bfa';
  ctx.lineWidth = 1.8 * dpr;
  ctx.beginPath();
  ctx.roundRect(b2X, b2Y, b2W, b2H, 8 * dpr);
  ctx.fill();
  ctx.stroke();

  const massText = formatMassLabel(engine.m2);
  ctx.fillStyle = '#f8fafc';
  ctx.font = `700 ${Math.max(11, Math.round(Math.min(b2W * 0.24, 24 * dpr)))}px "JetBrains Mono", monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(massText, b2X + b2W * 0.5, b2Y + b2H * 0.5);
  ctx.restore();

  // Velocity hint arrow under/above m2 if visible
  if (Math.abs(engine.v2) > 0.05 && b2X < w - 10 * dpr) {
    const arrowY = Math.max(24 * dpr, b2Y - 14 * dpr);
    const arrowCenter = b2X + b2W * 0.5;
    const len = Math.max(-44 * dpr, Math.min(44 * dpr, engine.v2 * 14 * dpr));
    if (Math.abs(len) > 6 * dpr) {
      ctx.save();
      ctx.strokeStyle = 'rgba(196, 181, 253, 0.78)';
      ctx.lineWidth = 2 * dpr;
      ctx.beginPath();
      ctx.moveTo(arrowCenter, arrowY);
      ctx.lineTo(arrowCenter + len, arrowY);
      ctx.stroke();
      const head = len > 0 ? -5 * dpr : 5 * dpr;
      ctx.beginPath();
      ctx.moveTo(arrowCenter + len, arrowY);
      ctx.lineTo(arrowCenter + len + head, arrowY - 4 * dpr);
      ctx.moveTo(arrowCenter + len, arrowY);
      ctx.lineTo(arrowCenter + len + head, arrowY + 4 * dpr);
      ctx.stroke();
      ctx.restore();
    }
  }

  // Phase space inset
  if (showPhase) {
    drawPhaseSpace(w, h, dpr);
  }
}

function addRipple(type) {
  const { w, h, dpr } = syncCanvasSize();
  const wallWidth = Math.max(22 * dpr, w * 0.04);
  const floorY = h - Math.max(46 * dpr, h * 0.16);
  const scale = (w - wallWidth - 20 * dpr) / 14.5;

  const rx = type === 'wall' ? wallWidth : wallWidth + (engine.x1 + engine.w1 * 0.5) * scale;
  const ry = floorY - engine.w1 * scale * 0.5;
  ripples.push({
    x: rx,
    y: ry,
    radius: 4 * dpr,
    alpha: 0.85,
    color: type === 'wall' ? 'rgba(56, 189, 248, ALPHA)' : 'rgba(196, 181, 253, ALPHA)',
  });
  if (ripples.length > 6) {
    ripples.shift();
  }
}

function stopLoop() {
  running = false;
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
  updateHud();
}

function tick(now) {
  if (!running) return;
  const rawDt = Math.min(0.05, Math.max(0, (now - lastFrameTime) / 1000));
  lastFrameTime = now;

  const res = engine.stepToTime(engine.time + rawDt * speed, { maxEvents: 250000 });
  if (res.deltaCollisions > 0) {
    if (res.lastEventType === 'wall') {
      wallFlash = 1;
    } else if (res.lastEventType === 'box') {
      boxFlash = 1;
    }
    addRipple(res.lastEventType || 'box');
    playClack(res.lastEventType || 'box');
  }

  wallFlash = Math.max(0, wallFlash - rawDt * 6);
  boxFlash = Math.max(0, boxFlash - rawDt * 6);
  ripples = ripples.filter((r) => {
    r.radius += rawDt * 180;
    r.alpha -= rawDt * 2.6;
    return r.alpha > 0.04;
  });

  if (res.done) {
    running = false;
    rafId = null;
    updateHud();
    draw();
    return;
  }

  updateHud();
  draw();
  rafId = requestAnimationFrame(tick);
}

function togglePlay() {
  if (engine.done) {
    resetSim(engine.m2);
  }
  if (running) {
    stopLoop();
    return;
  }
  ensureAudioCtx();
  running = true;
  lastFrameTime = performance.now();
  updateHud();
  rafId = requestAnimationFrame(tick);
}

function resetSim(mass2 = engine.m2) {
  stopLoop();
  engine.reset(mass2);
  wallFlash = 0;
  boxFlash = 0;
  ripples = [];
  els.massInput.value = String(engine.m2);
  updateHud();
  draw();
}

// Event bindings
els.playBtn.addEventListener('click', togglePlay);
els.resetBtn.addEventListener('click', () => resetSim(engine.m2));

els.soundToggle.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  if (soundEnabled) ensureAudioCtx();
  updateHud();
});

els.phaseToggle.addEventListener('click', () => {
  showPhase = !showPhase;
  updateHud();
  draw();
});

els.massForm.addEventListener('submit', (e) => {
  e.preventDefault();
  resetSim(clampMass(els.massInput.value));
  els.massInput.blur();
});

els.massInput.addEventListener('change', () => {
  resetSim(clampMass(els.massInput.value));
});

els.massSlider.addEventListener('input', () => {
  const mass = Math.pow(10, Number(els.massSlider.value));
  resetSim(mass);
});

els.massPresets.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-mass]');
  if (!btn) return;
  resetSim(Number(btn.dataset.mass));
});

els.speedSlider.addEventListener('input', () => {
  const raw = Math.pow(10, Number(els.speedSlider.value));
  speed = Math.max(0.01, Math.min(4, Math.round(raw * 100) / 100));
  updateHud();
});

els.speedChips.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-speed]');
  if (!btn) return;
  speed = Number(btn.dataset.speed);
  updateHud();
});

window.addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const tag = e.target && e.target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

  if (e.code === 'Space') {
    e.preventDefault();
    togglePlay();
  } else if (e.key.toLowerCase() === 'r') {
    e.preventDefault();
    resetSim(engine.m2);
  }
});

window.addEventListener('resize', draw);
window.addEventListener('playground:langchange', () => {
  updateHud();
  draw();
});

updateHud();
draw();
