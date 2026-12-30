import { AudioEngine } from './audio-engine.js';

const pg = window.Playground;
const I18N = {
  ko: {
    pageTitle: 'REWIND — 녹음 & 역재생 오디오 스튜디오 | Playground',
    pageDescription: '브라우저에서 목소리를 바로 녹음하거나 오디오 파일을 올려 거꾸로 재생(역재생), 속도 조절, 자동 볼륨 증폭, WAV 다운로드까지 할 수 있는 무료 웹 오디오 스튜디오.',
    brandSub: '녹음 & 역재생 오디오 스튜디오',
    statusIdle: '대기 중',
    statusRecording: '녹음 중',
    statusStarting: '마이크 연결 중...',
    statusReverse: '역재생 중',
    statusForward: '원본 재생 중',
    statusReady: '재생 준비 완료',
    statusAnalyzing: '파일 분석 중...',
    uploadTitle: '오디오 파일 불러오기 (MP3, WAV, M4A 등)',
    uploadBtn: '파일 불러오기',
    alertCloseAria: '알림 닫기',
    dropHint: '오디오 파일을 여기에 놓아 역재생하기',
    screenAria: '오디오 파형 디스플레이',
    canvasAria: '녹음 파형 및 탐색 바',
    emptyTakeName: '녹음을 시작하거나 오디오 파일을 올려주세요',
    recordingTakeName: '마이크 입력을 녹음하고 있습니다...',
    emptyTitleHtml: '아래 <strong>녹음</strong> 버튼을 눌러 목소리를 담아보세요',
    emptyHint: '녹음이 끝나면 파형을 클릭해 원하는 지점부터 바로 역재생할 수 있습니다',
    transportAria: '녹음 및 재생 컨트롤',
    recStart: '녹음 시작',
    recStarting: '녹음 준비 중...',
    recStop: '녹음 중지',
    recConverting: '변환 중...',
    playReverse: '역재생',
    playOriginal: '원본 재생',
    pause: '일시정지',
    stopTitle: '정지 및 처음으로',
    stopAria: '정지',
    controlsAria: '속도 및 옵션 설정',
    speedLabel: '재생 속도',
    speedPresetsAria: '속도 프리셋',
    volumeLabel: '출력 볼륨',
    volumePresetsAria: '볼륨 프리셋',
    loopTitle: '반복 재생 (L)',
    loopBtn: '반복',
    rawMicTitle: '노이즈/에코 제거를 꺼서 노래·악기 원음을 그대로 녹음합니다',
    rawMicBtn: '원음 모드',
    downloadRev: '역재생 WAV',
    downloadOrig: '원본 WAV',
    takesAria: '녹음 기록',
    takesHeading: '녹음 목록',
    challengeTip: '거꾸로 말하기 챌린지: ① 문장 녹음 → ② 역재생 듣기 → ③ 들리는 대로 녹음 → ④ 역재생으로 확인!',
    takesEmpty: '아직 저장된 테이크가 없습니다. 녹음하면 이 목록에 자동으로 쌓여 여러 테이크를 비교할 수 있어요.',
    takeDefaultName: '녹음 테이크 #{num}',
    takeBtnRev: '◀ 역재생',
    takeBtnFwd: '▶ 원본',
    takeBtnWavTitle: '역재생 WAV 다운로드',
    takeBtnDel: '삭제',
    takeBtnDelTitle: '삭제',
    shortcutRec: '<kbd>R</kbd> 녹음/중지',
    shortcutSpace: '<kbd>Space</kbd> 역재생/정지',
    shortcutFwd: '<kbd>F</kbd> 원본 재생',
    shortcutLoop: '<kbd>L</kbd> 반복 토글',
    privacyNote: '모든 오디오는 브라우저 안에서만 처리되며 서버로 전송되지 않습니다.',
    waveformRev: '◀◀ REVERSE WAVEFORM',
    waveformFwd: '▶▶ ORIGINAL WAVEFORM',
    errPlay: '오디오 재생 중 오류가 발생했습니다: {msg}',
    errMicUnsupported: '이 브라우저에서는 마이크 녹음을 지원하지 않습니다. HTTPS 또는 localhost 환경에서 실행해 주세요.',
    errEmptyRecording: '녹음된 오디오 데이터가 없습니다.',
    errRecord: '녹음 중 오류가 발생했습니다.',
    errMicStart: '마이크 녹음을 시작할 수 없습니다.',
    errMicDenied: '마이크 접근 권한이 거부되었습니다. 브라우저 주소창의 사이트 설정에서 마이크 권한을 허용해 주세요.',
    errMicNotFound: '연결된 마이크를 찾을 수 없습니다. 마이크가 정상 연결되어 있는지 확인해 주세요.',
    errRecordProcess: '녹음 데이터를 처리하는 중 오류가 발생했습니다.',
    errFileDuringRec: '녹음 중에는 파일을 불러올 수 없습니다. 먼저 녹음을 중지해 주세요.',
    errFileDecode: '오디오 파일을 해석할 수 없습니다. MP3, WAV, M4A, OGG 등 브라우저가 지원하는 오디오 파일인지 확인해 주세요.',
    micSelectAria: '마이크 입력 장치 선택',
    micDefault: '기본 마이크',
    micUnnamed: '마이크 #{num}',
    errSilentRecording: '녹음은 완료되었지만 마이크 입력 소리가 감지되지 않았습니다. 다른 마이크를 선택하거나 Windows 소리 설정/독점 모드를 확인해 주세요. ({diag})',
    errMicMuted: '현재 선택된 마이크가 시스템에서 음소거(muted) 상태입니다. 다른 마이크를 선택하거나 음소거를 해제해 주세요.',
    guideAria: '이용 가이드 및 자주 묻는 질문',
    guideTitle: '거꾸로 말하기 가이드 & 자주 묻는 질문',
    guideChallengeTitle: '거꾸로 말하기 챌린지',
    guideChallenge1: '원하는 문장을 짧고 또렷하게 녹음합니다.',
    guideChallenge2: '역재생으로 들으면서 발음을 따라 연습합니다.',
    guideChallenge3: '들리는 대로 다시 녹음해 새 테이크를 만듭니다.',
    guideChallenge4: '새 테이크를 역재생해 원래 문장처럼 들리는지 확인하세요!',
    guideFeaturesTitle: '주요 기능',
    guideFeature1: 'AudioWorklet 기반 무손실 PCM 직접 녹음 (Safari/Chrome 호환)',
    guideFeature2: 'MP3, WAV, M4A, OGG 등 오디오 파일 드래그 앤 드롭 역재생',
    guideFeature3: '0.5x~2.0x 배속 재생 및 작은 녹음 자동 볼륨 증폭 · 300% 출력 부스트',
    guideFeature4: '원본 및 역재생 16-bit PCM WAV 파일 즉시 다운로드',
    faq1Q: '녹음한 음성이나 오디오 파일이 서버에 저장되나요?',
    faq1A: '아니요. 모든 녹음, 역재생 변환, 파형 분석, WAV 인코딩은 Web Audio API와 AudioWorklet으로 사용자의 브라우저 안에서만 처리되며 외부 서버로 전혀 전송되지 않습니다.',
    faq2Q: '녹음 소리가 너무 작거나 마이크가 안 잡힐 때는 어떻게 하나요?',
    faq2A: '하단 마이크 드롭다운에서 실제 사용 중인 마이크(예: 기본값 - ...)를 직접 선택해 보세요. 작은 녹음은 자동으로 볼륨을 증폭하며, 출력 볼륨 슬라이더로 최대 300%까지 더 키울 수 있습니다.',
  },
  en: {
    pageTitle: 'REWIND — Record & Reverse Audio Studio | Playground',
    pageDescription: 'Free browser audio studio to record your voice or upload audio files, play them backwards, adjust speed, auto-boost quiet mics, and download WAV files locally.',
    brandSub: 'Record & Reverse Audio Studio',
    statusIdle: 'Idle',
    statusRecording: 'Recording',
    statusStarting: 'Connecting mic...',
    statusReverse: 'Playing Reverse',
    statusForward: 'Playing Original',
    statusReady: 'Ready to Play',
    statusAnalyzing: 'Analyzing file...',
    uploadTitle: 'Load audio file (MP3, WAV, M4A, etc.)',
    uploadBtn: 'Load File',
    alertCloseAria: 'Dismiss alert',
    dropHint: 'Drop an audio file here to play it in reverse',
    screenAria: 'Audio waveform display',
    canvasAria: 'Recorded waveform and seek bar',
    emptyTakeName: 'Start recording or drop an audio file',
    recordingTakeName: 'Recording from microphone...',
    emptyTitleHtml: 'Press <strong>Record</strong> below to capture your voice',
    emptyHint: 'Click anywhere on the waveform after recording to jump and reverse-play',
    transportAria: 'Recording and playback controls',
    recStart: 'Record',
    recStarting: 'Starting...',
    recStop: 'Stop Rec',
    recConverting: 'Processing...',
    playReverse: 'Reverse',
    playOriginal: 'Original',
    pause: 'Pause',
    stopTitle: 'Stop and reset to start',
    stopAria: 'Stop',
    controlsAria: 'Speed and options',
    speedLabel: 'Playback Speed',
    speedPresetsAria: 'Speed presets',
    volumeLabel: 'Output Volume',
    volumePresetsAria: 'Volume presets',
    loopTitle: 'Toggle loop playback (L)',
    loopBtn: 'Loop',
    rawMicTitle: 'Disable noise suppression and echo cancellation to capture raw vocals or instruments',
    rawMicBtn: 'Raw Mic',
    downloadRev: 'Reverse WAV',
    downloadOrig: 'Original WAV',
    takesAria: 'Recording history',
    takesHeading: 'Takes',
    challengeTip: 'Reverse speech challenge: ① Record a phrase → ② Listen in reverse → ③ Mimic it → ④ Play backwards to check!',
    takesEmpty: 'No takes yet. Recordings appear here automatically so you can compare multiple takes.',
    takeDefaultName: 'Take #{num}',
    takeBtnRev: '◀ Reverse',
    takeBtnFwd: '▶ Original',
    takeBtnWavTitle: 'Download reverse WAV',
    takeBtnDel: 'Delete',
    takeBtnDelTitle: 'Delete',
    shortcutRec: '<kbd>R</kbd> Record/Stop',
    shortcutSpace: '<kbd>Space</kbd> Reverse/Pause',
    shortcutFwd: '<kbd>F</kbd> Original',
    shortcutLoop: '<kbd>L</kbd> Loop',
    privacyNote: 'All audio is processed locally in your browser and never uploaded to a server.',
    waveformRev: '◀◀ REVERSE WAVEFORM',
    waveformFwd: '▶▶ ORIGINAL WAVEFORM',
    errPlay: 'Playback error: {msg}',
    errMicUnsupported: 'Microphone recording is not supported in this browser. Please use HTTPS or localhost.',
    errEmptyRecording: 'No audio data was recorded.',
    errRecord: 'An error occurred while recording.',
    errMicStart: 'Could not start microphone recording.',
    errMicDenied: 'Microphone permission was denied. Please allow microphone access in your browser site settings.',
    errMicNotFound: 'No microphone was found. Please check that your microphone is connected.',
    errRecordProcess: 'An error occurred while processing the recording.',
    errFileDuringRec: 'Cannot load a file while recording. Please stop recording first.',
    errFileDecode: 'Could not decode this audio file. Please verify it is a supported format (MP3, WAV, M4A, OGG, etc.).',
    micSelectAria: 'Select microphone input',
    micDefault: 'Default Microphone',
    micUnnamed: 'Microphone #{num}',
    errSilentRecording: 'Recording finished, but no microphone audio was detected. Try another microphone or check OS sound/exclusive-mode settings. ({diag})',
    errMicMuted: 'The selected microphone is muted by the system. Please unmute it or pick another microphone.',
    guideAria: 'Guide and FAQ',
    guideTitle: 'Reverse Speech Guide & FAQ',
    guideChallengeTitle: 'Reverse Speech Challenge',
    guideChallenge1: 'Record a short, clear phrase with the microphone.',
    guideChallenge2: 'Play it in reverse and listen carefully to the sounds.',
    guideChallenge3: 'Mimic what you heard and record a new take.',
    guideChallenge4: 'Play the new take in reverse to hear if it matches your original phrase!',
    guideFeaturesTitle: 'Key Features',
    guideFeature1: 'Lossless direct PCM capture via AudioWorklet (works cleanly across modern browsers)',
    guideFeature2: 'Drag & drop MP3, WAV, M4A, OGG audio files to reverse them instantly',
    guideFeature3: '0.5x–2.0x speed control, automatic quiet-mic boost, and up to 300% output volume',
    guideFeature4: 'Instant 16-bit PCM WAV export for both original and reversed audio',
    faq1Q: 'Are my recordings or uploaded files sent to a server?',
    faq1A: 'No. Recording, reversing, waveform rendering, and WAV encoding run 100% locally in your browser using the Web Audio API.',
    faq2Q: 'What if my recording is quiet or the mic is not detected?',
    faq2A: 'Pick your active microphone from the dropdown menu. Quiet recordings are automatically boosted after stopping, and you can raise playback volume up to 300%.',
  },
};

if (pg) {
  pg.registerI18n(I18N);
}

const t = (key, vars) => (pg ? pg.t(key, vars) : key);
const getLang = () => (pg ? pg.getLang() : 'ko');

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
  volumeSlider: document.getElementById('volumeSlider'),
  volumeValue: document.getElementById('volumeValue'),
  volumeChips: Array.from(document.querySelectorAll('.chip[data-volume]')),
  micSelect: document.getElementById('micSelect'),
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
  rawMic: true,
  isStartingRec: false,
  isConverting: false,
  liveHistory: [],
  lastLivePushAt: 0,
  timeDomainBuf: null,
  rafId: null,
  canvasWidth: 600,
  canvasHeight: 176,
  lastAlertKey: null,
  lastAlertVars: null,
  lastAlertRaw: null,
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
  const locale = getLang() === 'ko' ? 'ko-KR' : 'en-US';
  return date.toLocaleTimeString(locale, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function getTakeDisplayName(take) {
  if (take.customName) return take.customName;
  return t('takeDefaultName', { num: take.takeNumber });
}

function getActiveTake() {
  return state.takes.find((tItem) => tItem.id === state.activeTakeId) || null;
}

// Alert handling
function showAlertKey(key, vars = null) {
  state.lastAlertKey = key;
  state.lastAlertVars = vars;
  state.lastAlertRaw = null;
  els.alertMessage.textContent = t(key, vars);
  els.alertBanner.hidden = false;
}

function showAlertRaw(message) {
  state.lastAlertKey = null;
  state.lastAlertVars = null;
  state.lastAlertRaw = message;
  els.alertMessage.textContent = message;
  els.alertBanner.hidden = false;
}

function refreshAlert() {
  if (els.alertBanner.hidden) return;
  if (state.lastAlertKey) {
    els.alertMessage.textContent = t(state.lastAlertKey, state.lastAlertVars);
  } else if (state.lastAlertRaw) {
    els.alertMessage.textContent = state.lastAlertRaw;
  }
}

function hideAlert() {
  state.lastAlertKey = null;
  state.lastAlertVars = null;
  state.lastAlertRaw = null;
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

    const now = performance.now();
    if (now - state.lastLivePushAt >= 33) {
      state.lastLivePushAt = now;
      state.liveHistory.push(level);
      const maxBars = Math.max(60, Math.floor(state.canvasWidth / 5));
      if (state.liveHistory.length > maxBars) {
        state.liveHistory.shift();
      }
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

function resamplePeaks(peaks, targetCount) {
  const len = peaks.length;
  if (len <= targetCount) return peaks;
  const out = new Array(targetCount);
  for (let i = 0; i < targetCount; i++) {
    const start = Math.floor((i * len) / targetCount);
    const end = Math.min(len, Math.max(start + 1, Math.floor(((i + 1) * len) / targetCount)));
    let maxVal = 0;
    for (let j = start; j < end; j++) {
      if (peaks[j] > maxVal) maxVal = peaks[j];
    }
    out[i] = maxVal;
  }
  return out;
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
  const progress = take.duration > 0 ? Math.max(0, Math.min(1, engine.getCurrentPosition() / take.duration)) : 0;

  const gap = w < 460 ? 1.2 : 1.5;
  const minBarWidth = 2;
  const maxBarsForWidth = Math.max(32, Math.floor((w + gap) / (minBarWidth + gap)));
  const renderPeaks = resamplePeaks(peaks, Math.min(peaks.length, maxBarsForWidth));

  const barCount = renderPeaks.length;
  const barWidth = (w - gap * (barCount - 1)) / barCount;
  const maxAmp = h * 0.41;
  const playX = Math.max(0, Math.min(w, progress * w));

  const activeColor = isRev ? '#ff5e3a' : '#26e0a4';
  const activeColorLight = isRev ? '#ff9478' : '#7ef7ce';
  const idleColor = isRev ? 'rgba(255, 94, 58, 0.28)' : 'rgba(38, 224, 164, 0.25)';

  const grad = ctx2d.createLinearGradient(0, midY - maxAmp, 0, midY + maxAmp);
  grad.addColorStop(0, activeColorLight);
  grad.addColorStop(0.5, activeColor);
  grad.addColorStop(1, activeColorLight);

  for (let i = 0; i < barCount; i++) {
    const x = i * (barWidth + gap);
    const amp = Math.max(2, renderPeaks[i] * maxAmp);
    const isPlayed = progress > 0 && (x + barWidth * 0.5) <= playX;
    ctx2d.fillStyle = isPlayed ? grad : idleColor;

    const y = midY - amp;
    const barH = amp * 2;
    ctx2d.beginPath();
    ctx2d.roundRect(x, y, barWidth, barH, Math.min(barWidth / 2, 2));
    ctx2d.fill();
  }

  // Playhead line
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
  ctx2d.fillText(isRev ? t('waveformRev') : t('waveformFwd'), 12, 20);
  ctx2d.restore();
}

function drawRecordingWaveform(w, h, midY) {
  const maxAmp = h * 0.42;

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
  const starting = state.isStartingRec;
  const busyRec = rec || starting;
  const playing = engine.isPlaying;

  els.waveformEmpty.hidden = busyRec || hasTake;
  els.waveformWrap.classList.toggle('interactive', !busyRec && hasTake);

  els.recordBtn.classList.toggle('recording', rec);
  els.recordBtn.classList.toggle('starting', starting);
  els.recordBtn.disabled = starting || state.isConverting;
  els.recordBtn.setAttribute('aria-pressed', String(rec));
  els.recordBtn.setAttribute('aria-busy', String(starting || state.isConverting));
  els.recordBtnText.textContent = state.isConverting
    ? t('recConverting')
    : starting
      ? t('recStarting')
      : rec
        ? t('recStop')
        : t('recStart');

  els.reverseBtn.disabled = busyRec || !hasTake;
  els.forwardBtn.disabled = busyRec || !hasTake;
  els.stopBtn.disabled = busyRec || !hasTake;
  els.downloadRevBtn.disabled = busyRec || !hasTake;
  els.downloadOrigBtn.disabled = busyRec || !hasTake;

  const playingRev = playing && engine.playMode === 'reverse';
  const playingFwd = playing && engine.playMode === 'forward';

  els.reverseBtn.classList.toggle('active', playingRev);
  els.reverseBtn.querySelector('.icon-play').hidden = playingRev;
  els.reverseBtn.querySelector('.icon-pause').hidden = !playingRev;
  els.reverseBtnText.textContent = playingRev ? t('pause') : t('playReverse');

  els.forwardBtn.classList.toggle('active', playingFwd);
  els.forwardBtn.querySelector('.icon-play').hidden = playingFwd;
  els.forwardBtn.querySelector('.icon-pause').hidden = !playingFwd;
  els.forwardBtnText.textContent = playingFwd ? t('pause') : t('playOriginal');

  if (rec) {
    els.statusPill.dataset.state = 'recording';
    els.statusText.textContent = t('statusRecording');
    els.modeBadge.dataset.mode = 'recording';
    els.modeBadge.textContent = '● REC';
    els.reelGroup.dataset.spin = 'recording';
    const micInfo = engine.getActiveMicInfo();
    els.activeTakeName.textContent = micInfo.label || t('recordingTakeName');
    els.audioSpec.textContent = state.rawMic ? 'RAW MIC' : 'VOICE MIC';
  } else if (starting) {
    els.statusPill.dataset.state = 'recording';
    els.statusText.textContent = t('statusStarting');
    els.modeBadge.dataset.mode = 'recording';
    els.modeBadge.textContent = '● REC';
    els.reelGroup.dataset.spin = 'idle';
  } else if (playingRev) {
    els.statusPill.dataset.state = 'reverse';
    els.statusText.textContent = t('statusReverse');
    els.modeBadge.dataset.mode = 'reverse';
    els.modeBadge.textContent = '◀◀ REVERSE';
    els.reelGroup.dataset.spin = 'reverse';
  } else if (playingFwd) {
    els.statusPill.dataset.state = 'forward';
    els.statusText.textContent = t('statusForward');
    els.modeBadge.dataset.mode = 'forward';
    els.modeBadge.textContent = '▶▶ ORIGINAL';
    els.reelGroup.dataset.spin = 'forward';
  } else if (hasTake) {
    els.statusPill.dataset.state = 'idle';
    els.statusText.textContent = t('statusReady');
    els.modeBadge.dataset.mode = state.displayMode;
    els.modeBadge.textContent = state.displayMode === 'reverse' ? '◀◀ REVERSE' : '▶▶ ORIGINAL';
    els.reelGroup.dataset.spin = 'idle';
  } else {
    els.statusPill.dataset.state = 'idle';
    els.statusText.textContent = t('statusIdle');
    els.modeBadge.dataset.mode = 'idle';
    els.modeBadge.textContent = 'READY';
    els.reelGroup.dataset.spin = 'idle';
    els.activeTakeName.textContent = t('emptyTakeName');
    els.currentTime.textContent = '00:00.0';
    els.totalTime.textContent = '00:00.0';
    els.audioSpec.textContent = '-- kHz';
  }

  if (!rec && hasTake) {
    els.activeTakeName.textContent = getTakeDisplayName(take);
    els.currentTime.textContent = formatTime(engine.getCurrentPosition());
    els.totalTime.textContent = formatTime(take.duration);
    const baseSpec = `${(take.sampleRate / 1000).toFixed(1)} kHz · ${take.channels === 1 ? 'MONO' : 'STEREO'}`;
    if (take.appliedGain && take.appliedGain > 1.1) {
      const db = Math.round(20 * Math.log10(take.appliedGain));
      els.audioSpec.textContent = `${baseSpec} · +${db}dB`;
    } else {
      els.audioSpec.textContent = baseSpec;
    }
  }

  drawWaveform();
}

function renderTakesList() {
  els.takesCount.textContent = String(state.takes.length);
  els.takesList.innerHTML = '';

  if (state.takes.length === 0) {
    const emptyLi = document.createElement('li');
    emptyLi.className = 'takes-empty';
    emptyLi.textContent = t('takesEmpty');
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
          <div class="take-meta">${formatTime(take.duration)} · ${formatClock(take.createdDate)}</div>
        </div>
      </div>
      <div class="take-actions">
        <button type="button" class="take-btn rev" data-action="reverse">${t('takeBtnRev')}</button>
        <button type="button" class="take-btn fwd" data-action="forward">${t('takeBtnFwd')}</button>
        <button type="button" class="take-btn" data-action="download" title="${t('takeBtnWavTitle')}">WAV</button>
        <button type="button" class="take-btn del" data-action="delete" title="${t('takeBtnDelTitle')}">${t('takeBtnDel')}</button>
      </div>
    `;
    li.querySelector('.take-name').textContent = getTakeDisplayName(take);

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

function addTake(decoded, customName = null) {
  state.takeCounter += 1;
  const take = {
    id: `take-${Date.now()}-${state.takeCounter}`,
    takeNumber: state.takeCounter,
    customName,
    createdDate: new Date(),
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
  const idx = state.takes.findIndex((tItem) => tItem.id === takeId);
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
    showAlertKey('errPlay', { msg: err.message });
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

  const resumeOffset =
    !engine.isPlaying && state.displayMode === mode && engine.pausedPosition > 0 && engine.pausedPosition < take.duration - 0.05
      ? engine.pausedPosition
      : 0;

  playTake(take, mode, resumeOffset);
}

engine.onPlaybackEnd = () => {
  syncUI();
};

const MIC_STORAGE_KEY = 'rewind-mic-device-id';

function loadSavedMicId() {
  try {
    return window.localStorage.getItem(MIC_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

function saveMicId(deviceId) {
  try {
    if (deviceId) {
      window.localStorage.setItem(MIC_STORAGE_KEY, deviceId);
    } else {
      window.localStorage.removeItem(MIC_STORAGE_KEY);
    }
  } catch {
    // Ignore storage access errors
  }
}

async function refreshMicDevices(activeDeviceId = '') {
  if (!els.micSelect) return;
  const currentValue = els.micSelect.value;
  const savedValue = loadSavedMicId();
  const devices = await AudioEngine.listInputDevices();
  const validDevices = devices.filter((d) => d.deviceId);

  els.micSelect.innerHTML = '';

  if (validDevices.length === 0) {
    const defaultOpt = document.createElement('option');
    defaultOpt.value = '';
    defaultOpt.textContent = t('micDefault');
    els.micSelect.appendChild(defaultOpt);
    els.micSelect.value = '';
    return;
  }

  // Put OS default recording device first and communications device last
  const rank = (id) => {
    if (id === 'default') return 0;
    if (id === 'communications') return 2;
    return 1;
  };
  const sorted = validDevices
    .map((dev, index) => ({ dev, index }))
    .sort((a, b) => rank(a.dev.deviceId) - rank(b.dev.deviceId) || a.index - b.index)
    .map(({ dev }) => dev);

  sorted.forEach((dev, idx) => {
    const opt = document.createElement('option');
    opt.value = dev.deviceId;
    opt.textContent = dev.label || t('micUnnamed', { num: idx + 1 });
    els.micSelect.appendChild(opt);
  });

  const ids = new Set(sorted.map((d) => d.deviceId));
  const preferred = [currentValue, savedValue, 'default', activeDeviceId, sorted[0].deviceId].find(
    (id) => id && ids.has(id)
  );
  els.micSelect.value = preferred || sorted[0].deviceId;
}

if (els.micSelect) {
  els.micSelect.addEventListener('change', () => {
    saveMicId(els.micSelect.value);
  });
}

if (navigator.mediaDevices && typeof navigator.mediaDevices.addEventListener === 'function') {
  navigator.mediaDevices.addEventListener('devicechange', () => {
    refreshMicDevices();
  });
}

// Record button handler
async function toggleRecording() {
  if (state.isStartingRec || state.isConverting) return;
  hideAlert();
  if (!engine.isRecording) {
    state.isStartingRec = true;
    state.liveHistory = [];
    state.lastLivePushAt = 0;
    syncUI();
    try {
      const selectedDeviceId = els.micSelect ? els.micSelect.value : '';
      await engine.startRecording({ rawAudio: state.rawMic, deviceId: selectedDeviceId });
      const micInfo = engine.getActiveMicInfo();
      refreshMicDevices(micInfo.deviceId);
      if (micInfo.muted) {
        showAlertKey('errMicMuted');
      }
      state.isStartingRec = false;
      syncUI();
      startRenderLoop();
    } catch (err) {
      state.isStartingRec = false;
      if (err.code === 'MIC_UNSUPPORTED') {
        showAlertKey('errMicUnsupported');
      } else if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        showAlertKey('errMicDenied');
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        showAlertKey('errMicNotFound');
      } else if (err.message) {
        showAlertRaw(err.message);
      } else {
        showAlertKey('errMicStart');
      }
      syncUI();
    }
  } else {
    state.isConverting = true;
    els.recordBtn.disabled = true;
    els.recordBtnText.textContent = t('recConverting');
    try {
      const decoded = await engine.stopRecording();
      if (decoded) {
        addTake(decoded);
        if (typeof decoded.rawPeak === 'number' && decoded.rawPeak < 0.0005) {
          const d = decoded.diagnostics || {};
          const diag = [
            `mic=${d.micLabel || 'unknown'}`,
            `ctx=${d.ctxState || '?'}`,
            `sr=${d.sampleRate || 0}`,
            `frames=${d.frames || 0}`,
            `peak=${(d.rawPeak || 0).toFixed(5)}`,
            `muted=${Boolean(d.muted)}`,
            `mode=${d.recorderMode || '?'}`,
          ].join(', ');
          showAlertKey('errSilentRecording', { diag });
        }
      }
    } catch (err) {
      if (err.code === 'EMPTY_RECORDING') {
        showAlertKey('errEmptyRecording');
      } else if (err.code === 'RECORD_ERROR') {
        showAlertKey('errRecord');
      } else if (err.message) {
        showAlertRaw(err.message);
      } else {
        showAlertKey('errRecordProcess');
      }
    } finally {
      state.isConverting = false;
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

  const displayName = getTakeDisplayName(take);
  const safeBase = displayName.replace(/[^\w가-힣-]+/g, '_').replace(/^_+|_+$/g, '') || 'audio';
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
    showAlertKey('errFileDuringRec');
    return;
  }

  try {
    els.statusText.textContent = t('statusAnalyzing');
    const decoded = await engine.decodeBlob(file);
    const cleanName = file.name.replace(/\.[^.]+$/, '');
    addTake(decoded, cleanName);
  } catch {
    showAlertKey('errFileDecode');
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

// Volume / boost control
function applyVolume(val) {
  const num = Number(val);
  const vol = Number.isFinite(num) ? Math.max(0, Math.min(3.0, num)) : 1.0;
  engine.setVolume(vol);
  if (els.volumeSlider) els.volumeSlider.value = String(vol);
  if (els.volumeValue) els.volumeValue.textContent = `${Math.round(vol * 100)}%`;
  els.volumeChips.forEach((chip) => {
    const chipVal = Number(chip.dataset.volume);
    chip.classList.toggle('active', Math.abs(chipVal - vol) < 0.01);
  });
}

if (els.volumeSlider) {
  els.volumeSlider.addEventListener('input', (e) => applyVolume(e.target.value));
}
els.volumeChips.forEach((chip) => {
  chip.addEventListener('click', () => applyVolume(chip.dataset.volume));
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

// Language change listener
window.addEventListener('playground:langchange', () => {
  refreshMicDevices();
  syncUI();
  renderTakesList();
  refreshAlert();
});

// Initial render
resizeCanvas();
syncUI();
renderTakesList();
refreshMicDevices();
