import { AudioEngine } from './audio-engine.js';

const engine = new AudioEngine();

// DOM references
const els = {
  statusPill: document.getElementById('statusPill'),
  statusText: document.getElementById('statusText'),
  fileInput: document.getElementById('fileInput'),
  alertBanner: document.getElementById('alertBanner'),
  alertMessage: document.getElementById('alertMessage'),
  alertClose: document.getElementById('alertClose'),

  deckDropZone: document.getElementById('deckDropZone'),
  modeBadge: document.getElementById('modeBadge'),
  activeTakeName: document.getElementById('activeTakeName'),
  reelGroup: document.getElementById('reelGroup'),
  currentTime: document.getElementById('currentTime'),
  totalTime: document.getElementById('totalTime'),
  waveformWrap: document.getElementById('waveformWrap'),
  waveformCanvas: document.getElementById('waveformCanvas'),
  waveformEmpty: document.getElementById('waveformEmpty'),
  meterFill: document.getElementById('meterFill'),
  audioSpec: document.getElementById('audioSpec'),

  recordBtn: document.getElementById('recordBtn'),
  recordBtnText: document.getElementById('recordBtnText'),
  reverseBtn: document.getElementById('reverseBtn'),
  reverseBtnText: document.getElementById('reverseBtnText'),
  forwardBtn: document.getElementById('forwardBtn'),
  forwardBtnText: document.getElementById('forwardBtnText'),
  stopBtn: document.getElementById('stopBtn'),

  speedSlider: document.getElementById('speedSlider'),
  speedValue: document.getElementById('speedValue'),
  speedChips: Array.from(document.querySelectorAll('.chip[data-speed]')),
  loopToggle: document.getElementById('loopToggle'),
  rawMicToggle: document.getElementById('rawMicToggle'),
  downloadRevBtn: document.getElementById('downloadRevBtn'),
  downloadOrigBtn: document.getElementById('downloadOrigBtn'),

  takesCount: document.getElementById('takesCount'),
  takesList: document.getElementById('takesList'),
};

// App state
const state = {
  takes: [],
  activeTakeId: null,
  takeCounter: 0,
  displayMode: 'reverse', // 'reverse' | 'forward'
  rawMic: false,
  liveHistory: [],
  timeDomainBuf: null,
  rafId: null,
  canvasWidth: 600,
  canvasHeight: 176,
};

const ctx2d = els.waveformCanvas.getContext('2d');

// Formatting helpers
function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) sec = 0;
  const mins = Math.floor(sec / 60);
  const secs = Math.floor(sec % 60);
  const tenths = Math.floor((sec % 1) * 10);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${tenths}`;
}

function formatClock(date) {
  return date.toLocaleTimeString('ko-KR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function getActiveTake() {
  return state.takes.find((t) => t.id === state.activeTakeId) || null;
}

// Alert handling
function showAlert(message) {
  els.alertMessage.textContent = message;
  els.alertBanner.hidden = false;
}

function hideAlert() {
  els.alertBanner.hidden = true;
}

els.alertClose.addEventListener('click', hideAlert);

// Canvas DPI resizing
function resizeCanvas() {
  const rect = els.waveformWrap.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  state.canvasWidth = Math.max(100, rect.width);
  state.canvasHeight = Math.max(80, rect.height);
  els.waveformCanvas.width = Math.round(state.canvasWidth * dpr);
  els.waveformCanvas.height = Math.round(state.canvasHeight * dpr);
  ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
  drawWaveform();
}

const resizeObserver = new ResizeObserver(resizeCanvas);
resizeObserver.observe(els.waveformWrap);

// Render loop
function startRenderLoop() {
  if (state.rafId) return;
  const tick = () => {
    updateLiveMetrics();
    drawWaveform();
    if (engine.isRecording || engine.isPlaying) {
      state.rafId = requestAnimationFrame(tick);
    } else {
      state.rafId = null;
      els.meterFill.style.width = '0%';
    }
  };
  state.rafId = requestAnimationFrame(tick);
}

function updateLiveMetrics() {
  if (engine.isRecording) {
    const elapsed = engine.getRecordingElapsed();
    els.currentTime.textContent = formatTime(elapsed);
    els.totalTime.textContent = 'REC';

    const level = engine.getLiveLevel();
    els.meterFill.style.width = `${Math.round(level * 100)}%`;

    state.liveHistory.push(level);
    const maxBars = Math.max(60, Math.floor(state.canvasWidth / 5));
    if (state.liveHistory.length > maxBars) {
      state.liveHistory.shift();
    }
  } else if (engine.isPlaying) {
    const take = getActiveTake();
    if (take) {
      const pos = engine.getCurrentPosition();
      els.currentTime.textContent = formatTime(pos);
      els.totalTime.textContent = formatTime(take.duration);
    }
    const level = engine.getLiveLevel();
    els.meterFill.style.width = `${Math.round(level * 100)}%`;
  }
}

function drawWaveform() {
  const w = state.canvasWidth;
  const h = state.canvasHeight;
  const midY = h / 2;

  ctx2d.clearRect(0, 0, w, h);

  // Subtle center reference line
  ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.06)';
  ctx2d.lineWidth = 1;
  ctx2d.beginPath();
  ctx2d.moveTo(0, midY);
  ctx2d.lineTo(w, midY);
  ctx2d.stroke();

  if (engine.isRecording) {
    drawRecordingWaveform(w, h, midY);
    return;
  }

  const take = getActiveTake();
  if (!take) return;

  const isRev = state.displayMode === 'reverse';
  const peaks = isRev ? take.peaksReverse : take.peaksForward;
  const progress = take.duration > 0 ? engine.getCurrentPosition() / take.duration : 0;

  const barCount = peaks.length;
  const gap = 1.5;
  const barWidth = Math.max(1.5, (w - gap * (barCount - 1)) / barCount);
  const maxAmp = h * 0.41;

  const activeColor = isRev ? '#ff5e3a' : '#26e0a4';
  const activeColorLight = isRev ? '#ff9478' : '#7ef7ce';
  const idleColor = isRev ? 'rgba(255, 94, 58, 0.28)' : 'rgba(38, 224, 164, 0.25)';

  const grad = ctx2d.createLinearGradient(0, midY - maxAmp, 0, midY + maxAmp);
  grad.addColorStop(0, activeColorLight);
  grad.addColorStop(0.5, activeColor);
  grad.addColorStop(1, activeColorLight);

  for (let i = 0; i < barCount; i++) {
    const x = i * (barWidth + gap);
    const ratio = i / barCount;
    const amp = Math.max(2, peaks[i] * maxAmp);
    ctx2d.fillStyle = ratio <= progress ? grad : idleColor;

    const y = midY - amp;
    const barH = amp * 2;
    ctx2d.beginPath();
    ctx2d.roundRect(x, y, barWidth, barH, Math.min(barWidth / 2, 2));
    ctx2d.fill();
  }

  // Playhead line
  const playX = Math.max(0, Math.min(w, progress * w));
  ctx2d.save();
  ctx2d.strokeStyle = '#ffffff';
  ctx2d.lineWidth = 2;
  ctx2d.shadowColor = activeColor;
  ctx2d.shadowBlur = 10;
  ctx2d.beginPath();
  ctx2d.moveTo(playX, 8);
  ctx2d.lineTo(playX, h - 8);
  ctx2d.stroke();

  // Playhead cap
  ctx2d.fillStyle = '#ffffff';
  ctx2d.beginPath();
  ctx2d.arc(playX, 10, 4, 0, Math.PI * 2);
  ctx2d.fill();
  ctx2d.restore();

  // Direction corner watermark
  ctx2d.save();
  ctx2d.font = '600 11px "JetBrains Mono", monospace';
  ctx2d.fillStyle = isRev ? 'rgba(255, 130, 102, 0.75)' : 'rgba(110, 240, 196, 0.75)';
  ctx2d.fillText(isRev ? '◀◀ REVERSE WAVEFORM' : '▶▶ ORIGINAL WAVEFORM', 12, 20);
  ctx2d.restore();
}

function drawRecordingWaveform(w, h, midY) {
  const maxAmp = h * 0.42;

  // Scrolling bars from liveHistory
  const history = state.liveHistory;
  const barStep = 5;
  const barW = 3;
  const startX = Math.max(0, w - history.length * barStep);

  for (let i = 0; i < history.length; i++) {
    const x = startX + i * barStep;
    const amp = Math.max(2, history[i] * maxAmp);
    const alpha = 0.3 + (i / Math.max(1, history.length)) * 0.65;
    ctx2d.fillStyle = `rgba(255, 59, 78, ${alpha.toFixed(2)})`;
    ctx2d.beginPath();
    ctx2d.roundRect(x, midY - amp, barW, amp * 2, 1.5);
    ctx2d.fill();
  }

  // Live oscilloscope overlay
  state.timeDomainBuf = engine.getLiveTimeDomainData(state.timeDomainBuf);
  if (state.timeDomainBuf) {
    ctx2d.save();
    ctx2d.strokeStyle = 'rgba(255, 195, 202, 0.85)';
    ctx2d.lineWidth = 1.6;
    ctx2d.shadowColor = '#ff3b4e';
    ctx2d.shadowBlur = 8;
    ctx2d.beginPath();
    const slice = w / state.timeDomainBuf.length;
    for (let i = 0; i < state.timeDomainBuf.length; i += 4) {
      const x = i * slice;
      const y = midY + state.timeDomainBuf[i] * (h * 0.36);
      if (i === 0) ctx2d.moveTo(x, y);
      else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();
    ctx2d.restore();
  }
}

// UI synchronization
function syncUI() {
  const take = getActiveTake();
  const hasTake = Boolean(take);
  const rec = engine.isRecording;
  const playing = engine.isPlaying;

  // Empty overlay & interactive cursor
  els.waveformEmpty.hidden = rec || hasTake;
  els.waveformWrap.classList.toggle('interactive', !rec && hasTake);

  // Record button
  els.recordBtn.classList.toggle('recording', rec);
  els.recordBtn.setAttribute('aria-pressed', String(rec));
  els.recordBtnText.textContent = rec ? '녹음 중지' : '녹음 시작';

  // Playback buttons disabled state
  els.reverseBtn.disabled = rec || !hasTake;
  els.forwardBtn.disabled = rec || !hasTake;
  els.stopBtn.disabled = rec || !hasTake;
  els.downloadRevBtn.disabled = rec || !hasTake;
  els.downloadOrigBtn.disabled = rec || !hasTake;

  // Active play states
  const playingRev = playing && engine.playMode === 'reverse';
  const playingFwd = playing && engine.playMode === 'forward';

  els.reverseBtn.classList.toggle('active', playingRev);
  els.reverseBtn.querySelector('.icon-play').hidden = playingRev;
  els.reverseBtn.querySelector('.icon-pause').hidden = !playingRev;
  els.reverseBtnText.textContent = playingRev ? '일시정지' : '역재생';

  els.forwardBtn.classList.toggle('active', playingFwd);
  els.forwardBtn.querySelector('.icon-play').hidden = playingFwd;
  els.forwardBtn.querySelector('.icon-pause').hidden = !playingFwd;
  els.forwardBtnText.textContent = playingFwd ? '일시정지' : '원본 재생';

  // Status pill, mode badge, reels
  if (rec) {
    els.statusPill.dataset.state = 'recording';
    els.statusText.textContent = '녹음 중';
    els.modeBadge.dataset.mode = 'recording';
    els.modeBadge.textContent = '● REC';
    els.reelGroup.dataset.spin = 'recording';
    els.activeTakeName.textContent = '마이크 입력을 녹음하고 있습니다...';
    els.audioSpec.textContent = state.rawMic ? 'RAW MIC' : 'VOICE MIC';
  } else if (playingRev) {
    els.statusPill.dataset.state = 'reverse';
    els.statusText.textContent = '역재생 중';
    els.modeBadge.dataset.mode = 'reverse';
    els.modeBadge.textContent = '◀◀ REVERSE';
    els.reelGroup.dataset.spin = 'reverse';
  } else if (playingFwd) {
    els.statusPill.dataset.state = 'forward';
    els.statusText.textContent = '원본 재생 중';
    els.modeBadge.dataset.mode = 'forward';
    els.modeBadge.textContent = '▶▶ ORIGINAL';
    els.reelGroup.dataset.spin = 'forward';
  } else if (hasTake) {
    els.statusPill.dataset.state = 'idle';
    els.statusText.textContent = '재생 준비 완료';
    els.modeBadge.dataset.mode = state.displayMode;
    els.modeBadge.textContent = state.displayMode === 'reverse' ? '◀◀ REVERSE' : '▶▶ ORIGINAL';
    els.reelGroup.dataset.spin = 'idle';
  } else {
    els.statusPill.dataset.state = 'idle';
    els.statusText.textContent = '대기 중';
    els.modeBadge.dataset.mode = 'idle';
    els.modeBadge.textContent = 'READY';
    els.reelGroup.dataset.spin = 'idle';
    els.activeTakeName.textContent = '녹음을 시작하거나 오디오 파일을 올려주세요';
    els.currentTime.textContent = '00:00.0';
    els.totalTime.textContent = '00:00.0';
    els.audioSpec.textContent = '-- kHz';
  }

  if (!rec && hasTake) {
    els.activeTakeName.textContent = take.name;
    els.currentTime.textContent = formatTime(engine.getCurrentPosition());
    els.totalTime.textContent = formatTime(take.duration);
    els.audioSpec.textContent = `${(take.sampleRate / 1000).toFixed(1)} kHz · ${take.channels === 1 ? 'MONO' : 'STEREO'}`;
  }

  drawWaveform();
}

function renderTakesList() {
  els.takesCount.textContent = String(state.takes.length);
  els.takesList.innerHTML = '';

  if (state.takes.length === 0) {
    const emptyLi = document.createElement('li');
    emptyLi.className = 'takes-empty';
    emptyLi.textContent =
      '아직 저장된 테이크가 없습니다. 녹음하면 이 목록에 자동으로 쌓여 여러 테이크를 비교할 수 있어요.';
    els.takesList.appendChild(emptyLi);
    return;
  }

  state.takes.forEach((take, idx) => {
    const li = document.createElement('li');
    li.className = `take-item${take.id === state.activeTakeId ? ' selected' : ''}`;
    li.dataset.id = take.id;

    const displayNumber = state.takes.length - idx;
    li.innerHTML = `
      <div class="take-info">
        <span class="take-index">#${displayNumber}</span>
        <div class="take-text">
          <div class="take-name"></div>
          <div class="take-meta">${formatTime(take.duration)} · ${take.createdAt}</div>
        </div>
      </div>
      <div class="take-actions">
        <button type="button" class="take-btn rev" data-action="reverse">◀ 역재생</button>
        <button type="button" class="take-btn fwd" data-action="forward">▶ 원본</button>
        <button type="button" class="take-btn" data-action="download" title="역재생 WAV 다운로드">WAV</button>
        <button type="button" class="take-btn del" data-action="delete" title="삭제">삭제</button>
      </div>
    `;
    li.querySelector('.take-name').textContent = take.name;

    li.addEventListener('click', (e) => {
      const actionBtn = e.target.closest('button[data-action]');
      if (actionBtn) {
        e.stopPropagation();
        const action = actionBtn.dataset.action;
        if (action === 'reverse') {
          selectTake(take.id, 'reverse');
          playTake(take, 'reverse', 0);
        } else if (action === 'forward') {
          selectTake(take.id, 'forward');
          playTake(take, 'forward', 0);
        } else if (action === 'download') {
          downloadTake(take, 'reverse');
        } else if (action === 'delete') {
          deleteTake(take.id);
        }
        return;
      }
      selectTake(take.id, state.displayMode);
    });

    els.takesList.appendChild(li);
  });
}

function addTake(decoded, name) {
  state.takeCounter += 1;
  const take = {
    id: `take-${Date.now()}-${state.takeCounter}`,
    name: name || `녹음 테이크 #${state.takeCounter}`,
    createdAt: formatClock(new Date()),
    ...decoded,
  };
  state.takes.unshift(take);
  selectTake(take.id, 'reverse');
  renderTakesList();
}

function selectTake(takeId, mode = 'reverse') {
  if (engine.isRecording) return;
  if (state.activeTakeId !== takeId) {
    engine.stopPlayback(true);
    state.activeTakeId = takeId;
  }
  state.displayMode = mode;
  const take = getActiveTake();
  if (take) {
    engine.activeBuffer = mode === 'reverse' ? take.reversedBuffer : take.originalBuffer;
  }
  renderTakesList();
  syncUI();
}

function deleteTake(takeId) {
  const idx = state.takes.findIndex((t) => t.id === takeId);
  if (idx === -1) return;

  if (state.activeTakeId === takeId) {
    engine.stopPlayback(true);
    engine.activeBuffer = null;
  }

  state.takes.splice(idx, 1);

  if (state.activeTakeId === takeId) {
    state.activeTakeId = state.takes[0]?.id || null;
    const next = getActiveTake();
    if (next) {
      engine.activeBuffer =
        state.displayMode === 'reverse' ? next.reversedBuffer : next.originalBuffer;
    }
  }

  renderTakesList();
  syncUI();
}

// Playback actions
async function playTake(take, mode, offset = 0) {
  if (!take || engine.isRecording) return;
  hideAlert();
  state.displayMode = mode;
  const buffer = mode === 'reverse' ? take.reversedBuffer : take.originalBuffer;
  try {
    await engine.play(buffer, {
      mode,
      offset,
      rate: engine.playbackRate,
      loop: engine.loop,
    });
    syncUI();
    startRenderLoop();
  } catch (err) {
    showAlert(`오디오 재생 중 오류가 발생했습니다: ${err.message}`);
    syncUI();
  }
}

function togglePlayMode(mode) {
  const take = getActiveTake();
  if (!take || engine.isRecording) return;

  if (engine.isPlaying && engine.playMode === mode) {
    engine.stopPlayback(false);
    syncUI();
    return;
  }

  // Resume from paused position if staying in same mode, else start at 0
  const resumeOffset =
    !engine.isPlaying && state.displayMode === mode && engine.pausedPosition > 0 && engine.pausedPosition < take.duration - 0.05
      ? engine.pausedPosition
      : 0;

  playTake(take, mode, resumeOffset);
}

engine.onPlaybackEnd = () => {
  syncUI();
};

// Record button handler
async function toggleRecording() {
  hideAlert();
  if (!engine.isRecording) {
    try {
      state.liveHistory = [];
      await engine.startRecording({ rawAudio: state.rawMic });
      syncUI();
      startRenderLoop();
    } catch (err) {
      let msg = err.message || '마이크 녹음을 시작할 수 없습니다.';
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        msg = '마이크 접근 권한이 거부되었습니다. 브라우저 주소창의 사이트 설정에서 마이크 권한을 허용해 주세요.';
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        msg = '연결된 마이크를 찾을 수 없습니다. 마이크가 정상 연결되어 있는지 확인해 주세요.';
      }
      showAlert(msg);
      syncUI();
    }
  } else {
    els.recordBtn.disabled = true;
    els.recordBtnText.textContent = '변환 중...';
    try {
      const decoded = await engine.stopRecording();
      if (decoded) {
        addTake(decoded);
      }
    } catch (err) {
      showAlert(err.message || '녹음 데이터를 처리하는 중 오류가 발생했습니다.');
    } finally {
      els.recordBtn.disabled = false;
      syncUI();
    }
  }
}

// WAV download
function downloadTake(take, mode) {
  if (!take) return;
  const buffer = mode === 'reverse' ? take.reversedBuffer : take.originalBuffer;
  const blob = AudioEngine.encodeWav(buffer);
  const url = URL.createObjectURL(blob);

  const safeBase = take.name.replace(/[^\w가-힣-]+/g, '_').replace(/^_+|_+$/g, '') || 'audio';
  const suffix = mode === 'reverse' ? 'reverse' : 'original';

  const a = document.createElement('a');
  a.href = url;
  a.download = `${safeBase}_${suffix}.wav`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// File upload & Drag-and-drop
async function handleAudioFile(file) {
  if (!file) return;
  hideAlert();
  if (engine.isRecording) {
    showAlert('녹음 중에는 파일을 불러올 수 없습니다. 먼저 녹음을 중지해 주세요.');
    return;
  }

  try {
    els.statusText.textContent = '파일 분석 중...';
    const decoded = await engine.decodeBlob(file);
    const cleanName = file.name.replace(/\.[^.]+$/, '');
    addTake(decoded, cleanName);
  } catch {
    showAlert('오디오 파일을 해석할 수 없습니다. MP3, WAV, M4A, OGG 등 브라우저가 지원하는 오디오 파일인지 확인해 주세요.');
    syncUI();
  }
}

els.fileInput.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (file) handleAudioFile(file);
  e.target.value = '';
});

let dragDepth = 0;
els.deckDropZone.addEventListener('dragenter', (e) => {
  e.preventDefault();
  dragDepth += 1;
  els.deckDropZone.classList.add('drag-over');
});

els.deckDropZone.addEventListener('dragover', (e) => {
  e.preventDefault();
});

els.deckDropZone.addEventListener('dragleave', () => {
  dragDepth = Math.max(0, dragDepth - 1);
  if (dragDepth === 0) {
    els.deckDropZone.classList.remove('drag-over');
  }
});

els.deckDropZone.addEventListener('drop', (e) => {
  e.preventDefault();
  dragDepth = 0;
  els.deckDropZone.classList.remove('drag-over');
  const file = e.dataTransfer?.files?.[0];
  if (file) handleAudioFile(file);
});

// Waveform click-to-seek
els.waveformWrap.addEventListener('pointerdown', (e) => {
  const take = getActiveTake();
  if (!take || engine.isRecording) return;

  const rect = els.waveformWrap.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  const seekTime = ratio * take.duration;

  playTake(take, state.displayMode, seekTime);
});

// Transport buttons
els.recordBtn.addEventListener('click', toggleRecording);
els.reverseBtn.addEventListener('click', () => togglePlayMode('reverse'));
els.forwardBtn.addEventListener('click', () => togglePlayMode('forward'));
els.stopBtn.addEventListener('click', () => {
  engine.stopPlayback(true);
  syncUI();
});

// Speed control
function applySpeed(val) {
  const rate = Math.max(0.5, Math.min(2.0, Number(val) || 1.0));
  engine.setPlaybackRate(rate);
  els.speedSlider.value = String(rate);
  els.speedValue.textContent = `${rate.toFixed(2)}x`;
  els.speedChips.forEach((chip) => {
    const chipVal = Number(chip.dataset.speed);
    chip.classList.toggle('active', Math.abs(chipVal - rate) < 0.01);
  });
}

els.speedSlider.addEventListener('input', (e) => applySpeed(e.target.value));
els.speedChips.forEach((chip) => {
  chip.addEventListener('click', () => applySpeed(chip.dataset.speed));
});

// Toggles
function toggleLoop() {
  const next = !engine.loop;
  engine.setLoop(next);
  els.loopToggle.setAttribute('aria-pressed', String(next));
}

els.loopToggle.addEventListener('click', toggleLoop);

els.rawMicToggle.addEventListener('click', () => {
  state.rawMic = !state.rawMic;
  els.rawMicToggle.setAttribute('aria-pressed', String(state.rawMic));
});

// Export buttons
els.downloadRevBtn.addEventListener('click', () => downloadTake(getActiveTake(), 'reverse'));
els.downloadOrigBtn.addEventListener('click', () => downloadTake(getActiveTake(), 'forward'));

// Keyboard shortcuts
window.addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const tag = document.activeElement?.tagName;
  if (tag === 'INPUT' && document.activeElement.type !== 'range') return;
  if (tag === 'TEXTAREA') return;

  const key = e.key.toLowerCase();
  if (e.code === 'Space') {
    e.preventDefault();
    if (engine.isRecording) {
      toggleRecording();
    } else {
      togglePlayMode('reverse');
    }
  } else if (key === 'r') {
    e.preventDefault();
    toggleRecording();
  } else if (key === 'f') {
    e.preventDefault();
    togglePlayMode('forward');
  } else if (key === 'l') {
    e.preventDefault();
    toggleLoop();
  } else if (key === 'escape') {
    if (engine.isPlaying) {
      engine.stopPlayback(true);
      syncUI();
    }
  }
});

// Initial render
resizeCanvas();
syncUI();
renderTakesList();
