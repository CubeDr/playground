import { BOOKMARKS, DEFAULT_JULIA_C, pixelToComplex, renderFractalBuffer } from './engine.js';

const pg = window.Playground;

const I18N = {
  ko: {
    pageTitle: '프랙탈 탐색기 (Fractals Explorer) — Playground | hyuni.dev',
    pageDescription: '만델브로트 집합, 줄리아 집합, 버닝 쉽 프랙탈을 고화질로 탐험하세요. 드래그 이동, 마우스 휠 확대, 핀치 줌, 4가지 색상 팔레트, 유명 좌표 북마크, PNG 저장을 지원합니다.',
    title: '프랙탈 탐색기',
    hint: '드래그: 이동 · 휠/핀치: 확대·축소 · 더블클릭: 2배 확대',
    zoomLabel: '배율',
    centerLabel: '중심 좌표',
    iterLabel: '반복',
    canvasAria: '프랙탈 탐색 캔버스',
    typeLabel: '프랙탈',
    typeMandelbrot: '만델브로트',
    typeJulia: '줄리아',
    typeBurningShip: '버닝 쉽',
    paletteLabel: '팔레트',
    palCosmic: '코스믹',
    palEmber: '엠버',
    palEmerald: '에메랄드',
    palMono: '모노크롬',
    maxIterLabel: '최대 반복 횟수',
    zoomInAria: '확대',
    zoomOutAria: '축소',
    btnReset: '초기화',
    btnExport: 'PNG 저장',
    bookmarksLabel: '추천 좌표 북마크',
    bookmarksAria: '추천 좌표 북마크',
    bmOverview: '전체 보기',
    bmSeahorse: '해마 계곡',
    bmElephant: '코끼리 계곡',
    bmSpiral: '이중 나선',
    bmMinibrot: '미니브로트',
    bmJuliaSpiral: '줄리아 나선',
    bmBurningShip: '버닝 쉽',
    badgePreview: '프리뷰',
    badgeRender: '{ms} ms',
    guideAria: '프랙탈 탐색기 가이드 및 자주 묻는 질문',
    guideTitle: '프랙탈 가이드 & 자주 묻는 질문',
    guideWhatTitle: '탈출 시간 알고리즘이란?',
    guideWhatBody: '각 픽셀의 복소수 좌표를 z = z² + c에 반복 대입해 절댓값이 2를 넘어 발산하기까지 걸린 횟수를 계산합니다. 로그 기반 스무스 컬러링을 적용해 계단 현상 없이 부드러운 그라데이션을 표현합니다.',
    guideControlsTitle: '조작법',
    guideCtrl1: '드래그: 복소평면 위에서 자유롭게 이동',
    guideCtrl2: '마우스 휠 / 두 손가락 핀치: 커서 기준 확대·축소',
    guideCtrl3: '더블클릭: 클릭한 위치를 중심으로 2배 확대',
    guideTipsTitle: '선명하게 보는 팁',
    guideTipsBody: '해마 계곡이나 미니브로트처럼 고배율 영역에서는 반복 횟수를 400 이상으로 높이면 세밀한 경계가 나타납니다. 이동 중에는 빠른 프리뷰로 렌더링하고 멈추면 고화질로 자동 보정됩니다.',
    faq1Q: '만델브로트·줄리아·버닝 쉽 프랙탈의 차이는 무엇인가요?',
    faq1A: '만델브로트는 z = z² + c에서 c를 픽셀 좌표로 두고, 줄리아는 c를 고정한 채 초기값 z를 바꿉니다. 버닝 쉽은 z의 실수·허수부에 절댓값을 취해 불타는 배 같은 형태를 만듭니다.',
    faq2Q: '깊이 확대했을 때 경계가 흐릿해지거나 단순해지면 어떻게 하나요?',
    faq2A: '최대 반복 횟수(Max Iter) 슬라이더를 높이면 경계 주변의 미세한 나선과 미니브로트 구조가 훨씬 선명하게 드러납니다.',
    faq3Q: '현재 보고 있는 프랙탈 장면을 이미지로 저장할 수 있나요?',
    faq3A: '네. PNG 저장 버튼을 누르면 현재 좌표, 배율, 팔레트가 반영된 고화질 프랙탈 이미지를 바로 내려받을 수 있습니다.',
  },
  en: {
    pageTitle: 'Fractals Explorer — Playground | hyuni.dev',
    pageDescription: 'Explore Mandelbrot, Julia, and Burning Ship fractals right in your browser with drag-to-pan, wheel & pinch zoom, smooth coloring palettes, curated bookmarks, and PNG export.',
    title: 'Fractals Explorer',
    hint: 'Drag: Pan · Wheel / Pinch: Zoom · Double-Click: 2× Zoom',
    zoomLabel: 'ZOOM',
    centerLabel: 'CENTER',
    iterLabel: 'ITER',
    canvasAria: 'Interactive fractal viewport',
    typeLabel: 'Fractal',
    typeMandelbrot: 'Mandelbrot',
    typeJulia: 'Julia Set',
    typeBurningShip: 'Burning Ship',
    paletteLabel: 'Palette',
    palCosmic: 'Cosmic',
    palEmber: 'Ember',
    palEmerald: 'Emerald',
    palMono: 'Monochrome',
    maxIterLabel: 'Max Iterations',
    zoomInAria: 'Zoom in',
    zoomOutAria: 'Zoom out',
    btnReset: 'Reset',
    btnExport: 'Export PNG',
    bookmarksLabel: 'Curated Bookmarks',
    bookmarksAria: 'Curated fractal bookmarks',
    bmOverview: 'Overview',
    bmSeahorse: 'Seahorse Valley',
    bmElephant: 'Elephant Valley',
    bmSpiral: 'Double Spiral',
    bmMinibrot: 'Minibrot',
    bmJuliaSpiral: 'Julia Spiral',
    bmBurningShip: 'Burning Ship',
    badgePreview: 'Preview',
    badgeRender: '{ms} ms',
    guideAria: 'Fractals Explorer guide and FAQ',
    guideTitle: 'How It Works & FAQ',
    guideWhatTitle: 'Escape-Time Algorithm',
    guideWhatBody: 'Each pixel iterates z = z² + c until |z| exceeds 2. Normalized smooth coloring removes banding so zoom transitions remain fluid and vivid.',
    guideControlsTitle: 'Controls',
    guideCtrl1: 'Drag to pan smoothly across the complex plane.',
    guideCtrl2: 'Scroll wheel or pinch to zoom directly toward your cursor.',
    guideCtrl3: 'Double-click anywhere to zoom in 2× at that point.',
    guideTipsTitle: 'Sharpness Tip',
    guideTipsBody: 'Raise Max Iterations past 400 in deep regions like Seahorse Valley or Minibrot. Interactions render fast previews and automatically refine when you pause.',
    faq1Q: 'What is the difference between Mandelbrot, Julia, and Burning Ship?',
    faq1A: 'Mandelbrot varies c per pixel starting at z = 0; Julia fixes c and varies starting z; Burning Ship takes absolute values of z\'s real and imaginary parts each step.',
    faq2Q: 'Why do edges look simpler when zoomed deeply?',
    faq2A: 'Increase the Max Iterations slider to resolve finer spirals, filaments, and minibrot structures near the boundary.',
    faq3Q: 'Can I save my current fractal view as an image?',
    faq3A: 'Yes. Click Export PNG to download the current viewport with your active coordinates, zoom level, and palette.',
  },
};

if (pg) {
  pg.registerI18n(I18N);
}

const t = (key, vars) => (pg ? pg.t(key, vars) : key);

const els = {
  wrap: document.getElementById('canvasWrap'),
  canvas: document.getElementById('fractalCanvas'),
  badge: document.getElementById('renderBadge'),
  zoomReadout: document.getElementById('zoomReadout'),
  centerReadout: document.getElementById('centerReadout'),
  iterReadout: document.getElementById('iterReadout'),
  typeSelect: document.getElementById('typeSelect'),
  paletteSelect: document.getElementById('paletteSelect'),
  iterSlider: document.getElementById('iterSlider'),
  iterSliderVal: document.getElementById('iterSliderVal'),
  zoomInBtn: document.getElementById('zoomInBtn'),
  zoomOutBtn: document.getElementById('zoomOutBtn'),
  resetBtn: document.getElementById('resetBtn'),
  exportBtn: document.getElementById('exportBtn'),
  bookmarkList: document.getElementById('bookmarkList'),
};

const ctx = els.canvas.getContext('2d', { alpha: false });
let imageData = null;
let renderTimer = null;
let rafId = null;

const state = {
  type: 'mandelbrot',
  palette: 'cosmic',
  centerX: -0.5,
  centerY: 0,
  zoom: 1,
  maxIter: 200,
  juliaC: { ...DEFAULT_JULIA_C },
  activeBookmark: 'overview',
};

function formatZoom(zoom) {
  if (zoom >= 100000) return `${zoom.toExponential(2)}×`;
  if (zoom >= 100) return `${Math.round(zoom).toLocaleString()}×`;
  if (zoom >= 10) return `${zoom.toFixed(1)}×`;
  return `${zoom.toFixed(2)}×`;
}

function formatCoord(re, im) {
  const digits = state.zoom >= 1000 ? 7 : state.zoom >= 50 ? 5 : 4;
  const sign = im >= 0 ? '+' : '-';
  return `${re.toFixed(digits)} ${sign} ${Math.abs(im).toFixed(digits)}i`;
}

function updateHud() {
  els.zoomReadout.textContent = formatZoom(state.zoom);
  els.centerReadout.textContent = formatCoord(state.centerX, state.centerY);
  els.iterReadout.textContent = String(state.maxIter);
  els.iterSliderVal.textContent = String(state.maxIter);
  els.iterSlider.value = String(state.maxIter);
  els.typeSelect.value = state.type;
  els.paletteSelect.value = state.palette;

  els.bookmarkList.querySelectorAll('.fr-chip').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.bookmark === state.activeBookmark);
  });
}

function syncCanvasSize() {
  const rect = els.wrap.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const w = Math.max(120, Math.round(rect.width * dpr));
  const h = Math.max(80, Math.round(rect.height * dpr));
  if (els.canvas.width !== w || els.canvas.height !== h || !imageData) {
    els.canvas.width = w;
    els.canvas.height = h;
    imageData = ctx.createImageData(w, h);
  }
}

function showBadge(text) {
  els.badge.textContent = text;
  els.badge.classList.add('visible');
}

function render(step = 1) {
  syncCanvasSize();
  const t0 = performance.now();
  renderFractalBuffer(imageData.data, els.canvas.width, els.canvas.height, state, {
    step,
    type: state.type,
    maxIter: state.maxIter,
    palette: state.palette,
    juliaC: state.juliaC,
  });
  ctx.putImageData(imageData, 0, 0);
  const elapsed = Math.round(performance.now() - t0);
  showBadge(step > 1 ? t('badgePreview') : t('badgeRender', { ms: elapsed }));
  updateHud();
}

function scheduleRender({ preview = true, refineDelay = 180 } = {}) {
  if (renderTimer) {
    clearTimeout(renderTimer);
    renderTimer = null;
  }
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }

  if (preview) {
    rafId = requestAnimationFrame(() => {
      rafId = null;
      render(4);
    });
    renderTimer = setTimeout(() => {
      renderTimer = null;
      render(1);
    }, refineDelay);
  } else {
    rafId = requestAnimationFrame(() => {
      rafId = null;
      render(1);
    });
  }
}

function applyBookmark(id) {
  const bm = BOOKMARKS.find((item) => item.id === id);
  if (!bm) return;
  state.type = bm.type;
  state.centerX = bm.centerX;
  state.centerY = bm.centerY;
  state.zoom = bm.zoom;
  state.maxIter = bm.maxIter;
  state.juliaC = { ...bm.juliaC };
  state.activeBookmark = bm.id;
  scheduleRender({ preview: false });
}

function zoomAtClientPoint(factor, clientX, clientY, preview = true) {
  const rect = els.canvas.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;

  const px = ((clientX - rect.left) / rect.width) * els.canvas.width;
  const py = ((clientY - rect.top) / rect.height) * els.canvas.height;
  const before = pixelToComplex(px, py, els.canvas.width, els.canvas.height, state);

  state.zoom = Math.max(0.35, Math.min(1e12, state.zoom * factor));
  const after = pixelToComplex(px, py, els.canvas.width, els.canvas.height, state);
  state.centerX += before.re - after.re;
  state.centerY += before.im - after.im;
  state.activeBookmark = '';

  scheduleRender({ preview });
}

// Pointer drag & 2-finger pinch zoom
const activePointers = new Map();
let lastPinchDist = null;
let dragMoved = false;

function getPinchInfo() {
  const pts = Array.from(activePointers.values());
  if (pts.length < 2) return null;
  const dx = pts[1].x - pts[0].x;
  const dy = pts[1].y - pts[0].y;
  return {
    dist: Math.hypot(dx, dy),
    cx: (pts[0].x + pts[1].x) * 0.5,
    cy: (pts[0].y + pts[1].y) * 0.5,
  };
}

els.canvas.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 && e.pointerType === 'mouse') return;
  els.canvas.setPointerCapture(e.pointerId);
  activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  dragMoved = false;
  if (activePointers.size === 1) {
    els.wrap.classList.add('dragging');
    lastPinchDist = null;
  } else if (activePointers.size === 2) {
    const info = getPinchInfo();
    lastPinchDist = info ? info.dist : null;
  }
});

els.canvas.addEventListener('pointermove', (e) => {
  const prev = activePointers.get(e.pointerId);
  if (!prev) return;
  const dxClient = e.clientX - prev.x;
  const dyClient = e.clientY - prev.y;
  activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

  if (activePointers.size === 2) {
    const info = getPinchInfo();
    if (info && lastPinchDist && lastPinchDist > 8) {
      const ratio = info.dist / lastPinchDist;
      if (Math.abs(ratio - 1) > 0.004) {
        zoomAtClientPoint(ratio, info.cx, info.cy, true);
      }
    }
    lastPinchDist = info ? info.dist : null;
    dragMoved = true;
    return;
  }

  if (Math.abs(dxClient) > 1 || Math.abs(dyClient) > 1) {
    dragMoved = true;
  }
  const rect = els.canvas.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;

  const spanY = 2.8 / state.zoom;
  const spanX = spanY * (rect.width / rect.height);
  state.centerX -= (dxClient / rect.width) * spanX;
  state.centerY -= (dyClient / rect.height) * spanY;
  state.activeBookmark = '';
  scheduleRender({ preview: true, refineDelay: 200 });
});

function endPointer(e) {
  activePointers.delete(e.pointerId);
  if (activePointers.size < 2) {
    lastPinchDist = null;
  }
  if (activePointers.size === 0) {
    els.wrap.classList.remove('dragging');
    if (dragMoved) {
      scheduleRender({ preview: false });
    }
  }
}

els.canvas.addEventListener('pointerup', endPointer);
els.canvas.addEventListener('pointercancel', endPointer);

els.canvas.addEventListener('wheel', (e) => {
  e.preventDefault();
  const factor = e.deltaY < 0 ? 1.28 : 1 / 1.28;
  zoomAtClientPoint(factor, e.clientX, e.clientY, true);
}, { passive: false });

els.canvas.addEventListener('dblclick', (e) => {
  zoomAtClientPoint(2, e.clientX, e.clientY, false);
});

// UI controls
els.typeSelect.addEventListener('change', () => {
  const nextType = els.typeSelect.value;
  state.type = nextType;
  if (nextType === 'burningShip') {
    state.centerX = -0.4;
    state.centerY = -0.5;
    state.zoom = 0.9;
  } else if (nextType === 'julia') {
    state.centerX = 0;
    state.centerY = 0;
    state.zoom = 1.15;
    state.juliaC = { ...DEFAULT_JULIA_C };
  } else {
    state.centerX = -0.5;
    state.centerY = 0;
    state.zoom = 1;
  }
  state.activeBookmark = nextType === 'mandelbrot' ? 'overview' : nextType === 'julia' ? 'juliaSpiral' : '';
  scheduleRender({ preview: false });
});

els.paletteSelect.addEventListener('change', () => {
  state.palette = els.paletteSelect.value;
  scheduleRender({ preview: false });
});

els.iterSlider.addEventListener('input', () => {
  state.maxIter = Number(els.iterSlider.value);
  els.iterSliderVal.textContent = String(state.maxIter);
  els.iterReadout.textContent = String(state.maxIter);
  scheduleRender({ preview: true, refineDelay: 160 });
});

els.zoomInBtn.addEventListener('click', () => {
  const rect = els.canvas.getBoundingClientRect();
  zoomAtClientPoint(2, rect.left + rect.width * 0.5, rect.top + rect.height * 0.5, false);
});

els.zoomOutBtn.addEventListener('click', () => {
  const rect = els.canvas.getBoundingClientRect();
  zoomAtClientPoint(0.5, rect.left + rect.width * 0.5, rect.top + rect.height * 0.5, false);
});

els.resetBtn.addEventListener('click', () => {
  applyBookmark('overview');
});

els.exportBtn.addEventListener('click', () => {
  render(1);
  const link = document.createElement('a');
  link.download = `fractal-${state.type}-${Date.now()}.png`;
  link.href = els.canvas.toDataURL('image/png');
  link.click();
});

els.bookmarkList.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-bookmark]');
  if (!btn) return;
  applyBookmark(btn.dataset.bookmark);
});

let resizeTimer = null;
window.addEventListener('resize', () => {
  if (resizeTimer) clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    render(1);
  }, 140);
});

window.addEventListener('playground:langchange', () => {
  updateHud();
  els.badge.classList.remove('visible');
});

// Initial render
updateHud();
render(1);
