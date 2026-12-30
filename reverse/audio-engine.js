/**
 * AudioEngine: Web Audio API 기반 녹음, 역재생 버퍼 생성, 정/역재생, 속도 제어, WAV 인코딩 모듈
 */

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.mediaStream = null;
    this.isRecording = false;
    this.recordStartTime = 0;

    // Live input monitoring & raw PCM capture
    this.micSource = null;
    this.micAnalyser = null;
    this.recorderNode = null;
    this.silentGain = null;
    this.pcmChunks = [];
    this.pcmChannelCount = 0;
    this.pcmTotalFrames = 0;
    this.workletLoadedCtx = null;
    this.isWorkletRecorder = false;
    this.ctxStateHandler = null;
    this.activeMicLabel = '';
    this.activeMicTrack = null;

    // Playback state
    this.playbackSource = null;
    this.playbackGain = null;
    this.playbackCompressor = null;
    this.playbackAnalyser = null;
    this.isPlaying = false;
    this.playMode = 'reverse'; // 'reverse' | 'forward'
    this.playbackRate = 1.0;
    this.volume = 1.0;
    this.loop = false;

    // Accurate playhead tracking with dynamic playbackRate changes & output latency compensation
    this.activeBuffer = null;
    this.playOffset = 0;       // position in buffer (seconds) when current segment started
    this.playContextTime = 0;  // AudioContext.currentTime when current segment started
    this.pausedPosition = 0;   // saved position when stopped/paused
    this.segments = [];        // [{ startCtxTime, startOffset, rate }]
    this.playRequestId = 0;
    this.endTimeoutId = null;
    this.levelScratchBuf = null;

    this.onPlaybackEnd = null;
  }

  ensureContext() {
    if (!this.ctx || this.ctx.state === 'closed') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.workletLoadedCtx = null;
    }
    if (this.ctx.state !== 'running') {
      return this.ctx.resume().catch(() => {}).then(() => this.ctx);
    }
    return Promise.resolve(this.ctx);
  }

  static async listInputDevices() {
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.enumerateDevices !== 'function') {
      return [];
    }
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      return devices
        .filter((d) => d.kind === 'audioinput')
        .map((d) => ({ deviceId: d.deviceId || '', label: d.label || '' }));
    } catch {
      return [];
    }
  }

  getActiveMicInfo() {
    const settings =
      this.activeMicTrack && typeof this.activeMicTrack.getSettings === 'function'
        ? this.activeMicTrack.getSettings()
        : null;
    return {
      deviceId: settings && settings.deviceId ? settings.deviceId : '',
      label: this.activeMicLabel || '',
      muted: Boolean(this.activeMicTrack && this.activeMicTrack.muted),
      readyState: this.activeMicTrack ? this.activeMicTrack.readyState : '',
      ctxState: this.ctx ? this.ctx.state : '',
      sampleRate: this.ctx ? this.ctx.sampleRate : 0,
    };
  }

  cleanupRecordingResources() {
    if (this.ctx && this.ctxStateHandler) {
      this.ctx.removeEventListener('statechange', this.ctxStateHandler);
      this.ctxStateHandler = null;
    }
    if (this.recorderNode) {
      if (this.recorderNode.port) {
        this.recorderNode.port.onmessage = null;
      }
      if ('onaudioprocess' in this.recorderNode) {
        this.recorderNode.onaudioprocess = null;
      }
      try { this.recorderNode.disconnect(); } catch {}
      this.recorderNode = null;
    }
    if (this.silentGain) {
      try { this.silentGain.disconnect(); } catch {}
      this.silentGain = null;
    }
    if (this.micAnalyser) {
      try { this.micAnalyser.disconnect(); } catch {}
      this.micAnalyser = null;
    }
    if (this.micSource) {
      try { this.micSource.disconnect(); } catch {}
      this.micSource = null;
    }
    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach((t) => t.stop());
      this.mediaStream = null;
    }
    this.activeMicTrack = null;
    this.activeMicLabel = '';
    this.isWorkletRecorder = false;
    this.isRecording = false;
  }

  appendPcmChunk(channels) {
    if (!channels || channels.length === 0 || !channels[0] || channels[0].length === 0) {
      return;
    }
    if (this.pcmChannelCount === 0) {
      this.pcmChannelCount = channels.length;
    }
    this.pcmChunks.push(channels);
    this.pcmTotalFrames += channels[0].length;
  }

  async startRecording({ rawAudio = true, deviceId = '' } = {}) {
    if (this.isRecording) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      const err = new Error('이 브라우저에서는 마이크 녹음을 지원하지 않습니다. HTTPS 또는 localhost 환경에서 실행해 주세요.');
      err.code = 'MIC_UNSUPPORTED';
      throw err;
    }

    this.stopPlayback(false);

    if ('audioSession' in navigator) {
      try { navigator.audioSession.type = 'play-and-record'; } catch {}
    }

    await this.ensureContext();

    // Always disable echoCancellation during recording (playback is stopped).
    // On Windows Chrome/Edge, echoCancellation:true activates WASAPI AEC/Communications
    // processing which often outputs pure digital silence on headset/USB/interface mics.
    const baseConstraints = rawAudio
      ? { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
      : { echoCancellation: false, noiseSuppression: true, autoGainControl: true };

    try {
      if (deviceId) {
        try {
          this.mediaStream = await navigator.mediaDevices.getUserMedia({
            audio: { ...baseConstraints, deviceId: { exact: deviceId } },
          });
        } catch (constraintErr) {
          if (constraintErr && (constraintErr.name === 'OverconstrainedError' || constraintErr.name === 'NotFoundError')) {
            try {
              this.mediaStream = await navigator.mediaDevices.getUserMedia({
                audio: {
                  deviceId: { ideal: deviceId },
                  echoCancellation: false,
                  noiseSuppression: false,
                  autoGainControl: false,
                },
              });
            } catch {
              this.mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
            }
          } else {
            throw constraintErr;
          }
        }
      } else {
        try {
          this.mediaStream = await navigator.mediaDevices.getUserMedia({ audio: baseConstraints });
        } catch (constraintErr) {
          if (constraintErr && (constraintErr.name === 'OverconstrainedError' || constraintErr.name === 'NotFoundError')) {
            this.mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
          } else {
            throw constraintErr;
          }
        }
      }

      const audioTrack = this.mediaStream.getAudioTracks()[0] || null;
      this.activeMicTrack = audioTrack;
      this.activeMicLabel = audioTrack ? (audioTrack.label || '') : '';

      await this.ensureContext();
      if (this.ctx.state !== 'running') {
        try { await this.ctx.resume(); } catch {}
      }
      if (this.ctx.state !== 'running') {
        const oldCtx = this.ctx;
        try { await oldCtx.close(); } catch {}
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioCtx();
        this.workletLoadedCtx = null;
        try { await this.ctx.resume(); } catch {}
      }

      this.ctxStateHandler = () => {
        if (this.isRecording && this.ctx && this.ctx.state !== 'running') {
          this.ctx.resume().catch(() => {});
        }
      };
      this.ctx.addEventListener('statechange', this.ctxStateHandler);

      this.micSource = this.ctx.createMediaStreamSource(this.mediaStream);
      this.micAnalyser = this.ctx.createAnalyser();
      this.micAnalyser.fftSize = 2048;
      this.micAnalyser.smoothingTimeConstant = 0.78;

      this.pcmChunks = [];
      this.pcmChannelCount = 0;
      this.pcmTotalFrames = 0;

      // Silent sink so the entire mic chain (source -> analyser -> recorder -> silentGain -> destination)
      // is continuously pulled on WebKit/Safari as well as Chromium
      this.silentGain = this.ctx.createGain();
      this.silentGain.gain.value = 0;
      this.silentGain.connect(this.ctx.destination);

      this.micSource.connect(this.micAnalyser);

      let useWorklet = false;
      if (this.ctx.audioWorklet && typeof AudioWorkletNode !== 'undefined') {
        try {
          if (this.workletLoadedCtx !== this.ctx) {
            const workletUrl = new URL('./recorder-worklet.js', import.meta.url).href;
            await this.ctx.audioWorklet.addModule(workletUrl);
            this.workletLoadedCtx = this.ctx;
          }
          const node = new AudioWorkletNode(this.ctx, 'pcm-recorder-processor', {
            numberOfInputs: 1,
            numberOfOutputs: 1,
          });
          node.port.onmessage = (event) => {
            const data = event.data;
            if (data && data.type === 'chunk' && this.isRecording) {
              this.appendPcmChunk(data.channels);
            }
          };
          this.micAnalyser.connect(node);
          node.connect(this.silentGain);
          this.recorderNode = node;
          this.isWorkletRecorder = true;
          useWorklet = true;
        } catch {
          useWorklet = false;
        }
      }

      if (!useWorklet) {
        const processor = this.ctx.createScriptProcessor(4096, 1, 1);
        processor.onaudioprocess = (event) => {
          if (!this.isRecording) return;
          const samples = event.inputBuffer.getChannelData(0).slice();
          this.appendPcmChunk([samples]);
        };
        this.micAnalyser.connect(processor);
        processor.connect(this.silentGain);
        this.recorderNode = processor;
        this.isWorkletRecorder = false;
      }

      this.isRecording = true;
      this.recordStartTime = performance.now();
    } catch (err) {
      this.cleanupRecordingResources();
      this.pcmChunks = [];
      this.pcmChannelCount = 0;
      this.pcmTotalFrames = 0;
      throw err;
    }
  }

  async stopRecording() {
    if (!this.isRecording) return null;

    if (this.isWorkletRecorder && this.recorderNode && this.recorderNode.port) {
      const node = this.recorderNode;
      await new Promise((resolve) => {
        let settled = false;
        const finish = () => {
          if (settled) return;
          settled = true;
          clearTimeout(timeoutId);
          resolve();
        };
        const timeoutId = setTimeout(finish, 300);

        node.port.onmessage = (event) => {
          const data = event.data;
          if (!data) return;
          if (data.type === 'chunk') {
            this.appendPcmChunk(data.channels);
          } else if (data.type === 'stopped') {
            finish();
          }
        };

        try {
          node.port.postMessage({ type: 'stop' });
        } catch {
          finish();
        }
      });
    }

    const sampleRate = this.ctx.sampleRate;
    const ctxState = this.ctx.state;
    const channelCount = this.pcmChannelCount;
    const totalFrames = this.pcmTotalFrames;
    const chunks = this.pcmChunks;
    const recorderMode = this.isWorkletRecorder ? 'worklet' : 'script';
    const micLabel = this.activeMicLabel || '';
    const muted = Boolean(this.activeMicTrack && this.activeMicTrack.muted);
    const trackSettings = this.activeMicTrack && typeof this.activeMicTrack.getSettings === 'function'
      ? this.activeMicTrack.getSettings()
      : null;

    this.cleanupRecordingResources();
    this.pcmChunks = [];
    this.pcmChannelCount = 0;
    this.pcmTotalFrames = 0;

    if (totalFrames === 0 || channelCount === 0) {
      const err = new Error('녹음된 오디오 데이터가 없습니다.');
      err.code = 'EMPTY_RECORDING';
      throw err;
    }

    const originalBuffer = this.ctx.createBuffer(channelCount, totalFrames, sampleRate);
    for (let ch = 0; ch < channelCount; ch++) {
      const dst = originalBuffer.getChannelData(ch);
      let offset = 0;
      for (const chunk of chunks) {
        const src = chunk[ch] || chunk[0];
        dst.set(src, offset);
        offset += src.length;
      }
    }

    let rawPeak = 0;
    for (let ch = 0; ch < channelCount; ch++) {
      const data = originalBuffer.getChannelData(ch);
      for (let i = 0; i < data.length; i++) {
        const v = Math.abs(data[i]);
        if (v > rawPeak) rawPeak = v;
      }
    }

    const { appliedGain } = AudioEngine.normalizeRecordingBuffer(originalBuffer, rawPeak);

    const result = this.buildDecodedResult(originalBuffer);
    result.rawPeak = rawPeak;
    result.appliedGain = appliedGain;
    result.diagnostics = {
      micLabel,
      ctxState,
      sampleRate,
      frames: totalFrames,
      channels: channelCount,
      rawPeak,
      appliedGain,
      muted,
      recorderMode,
      echoCancellation: trackSettings ? trackSettings.echoCancellation : undefined,
      trackSampleRate: trackSettings ? trackSettings.sampleRate : undefined,
    };
    return result;
  }

  static normalizeRecordingBuffer(audioBuffer, rawPeak) {
    if (!Number.isFinite(rawPeak) || rawPeak < 0.0005) {
      return { appliedGain: 1.0 };
    }

    const numChannels = audioBuffer.numberOfChannels;
    const threshold = rawPeak * 0.1;
    let sumSq = 0;
    let activeCount = 0;

    for (let ch = 0; ch < numChannels; ch++) {
      const data = audioBuffer.getChannelData(ch);
      for (let i = 0; i < data.length; i++) {
        const s = data[i];
        if (Math.abs(s) >= threshold) {
          sumSq += s * s;
          activeCount += 1;
        }
      }
    }

    const activeRms = activeCount > 0 ? Math.sqrt(sumSq / activeCount) : 0;
    const peakGain = 0.9 / rawPeak;
    const rmsGain = activeRms > 0.001 ? 0.18 / activeRms : peakGain;
    const gain = Math.min(12.0, Math.max(1.0, Math.min(rmsGain, peakGain * 2.5)));

    if (gain <= 1.05) {
      return { appliedGain: 1.0 };
    }

    for (let ch = 0; ch < numChannels; ch++) {
      const data = audioBuffer.getChannelData(ch);
      for (let i = 0; i < data.length; i++) {
        const scaled = data[i] * gain;
        const abs = Math.abs(scaled);
        data[i] = abs <= 0.85
          ? scaled
          : Math.sign(scaled) * (0.85 + 0.12 * Math.tanh((abs - 0.85) / 0.12));
      }
    }

    return { appliedGain: gain };
  }

  buildDecodedResult(originalBuffer) {
    let rawPeak = 0;
    for (let ch = 0; ch < originalBuffer.numberOfChannels; ch++) {
      const data = originalBuffer.getChannelData(ch);
      for (let i = 0; i < data.length; i++) {
        const v = Math.abs(data[i]);
        if (v > rawPeak) rawPeak = v;
      }
    }

    const reversedBuffer = this.createReversedBuffer(originalBuffer);
    const peaksForward = AudioEngine.extractPeaks(originalBuffer, 512);
    const peaksReverse = [...peaksForward].reverse();

    return {
      originalBuffer,
      reversedBuffer,
      peaksForward,
      peaksReverse,
      duration: originalBuffer.duration,
      sampleRate: originalBuffer.sampleRate,
      channels: originalBuffer.numberOfChannels,
      rawPeak,
    };
  }

  async decodeBlob(blob) {
    const ctx = await this.ensureContext();
    const arrayBuffer = await blob.arrayBuffer();
    const originalBuffer = await ctx.decodeAudioData(arrayBuffer.slice(0));
    return this.buildDecodedResult(originalBuffer);
  }

  createReversedBuffer(originalBuffer) {
    const ctx = this.ctx;
    const { numberOfChannels, length, sampleRate } = originalBuffer;
    const reversed = ctx.createBuffer(numberOfChannels, length, sampleRate);

    for (let ch = 0; ch < numberOfChannels; ch++) {
      const src = originalBuffer.getChannelData(ch);
      const dst = reversed.getChannelData(ch);
      for (let i = 0, j = length - 1; i < length; i++, j--) {
        dst[i] = src[j];
      }
    }
    return reversed;
  }

  static extractPeaks(audioBuffer, barCount = 512) {
    const length = audioBuffer.length;
    const channels = audioBuffer.numberOfChannels;
    const peaks = new Float32Array(barCount);

    const channelData = [];
    for (let c = 0; c < channels; c++) {
      channelData.push(audioBuffer.getChannelData(c));
    }

    let maxPeak = 0.001;
    for (let i = 0; i < barCount; i++) {
      const start = Math.floor((i * length) / barCount);
      const end = Math.min(length, Math.max(start + 1, Math.floor(((i + 1) * length) / barCount)));
      let peak = 0;
      const step = Math.max(1, Math.floor((end - start) / 64));
      for (let j = start; j < end; j += step) {
        let sum = 0;
        for (let c = 0; c < channels; c++) {
          sum += Math.abs(channelData[c][j]);
        }
        const val = sum / channels;
        if (val > peak) peak = val;
      }
      peaks[i] = peak;
      if (peak > maxPeak) maxPeak = peak;
    }

    // Gentle normalization so quiet voice recordings are still clearly visible
    const normFactor = maxPeak > 0.15 ? 1 / maxPeak : 1 / 0.15;
    for (let i = 0; i < barCount; i++) {
      peaks[i] = Math.min(1, peaks[i] * normFactor);
    }

    return Array.from(peaks);
  }

  getAudibleContextTime() {
    if (!this.ctx) return 0;
    const ctx = this.ctx;
    if (typeof ctx.getOutputTimestamp === 'function') {
      const ts = ctx.getOutputTimestamp();
      if (ts && ts.contextTime > 0 && ts.performanceTime > 0) {
        const dt = Math.max(0, Math.min(0.1, (performance.now() - ts.performanceTime) / 1000));
        return ts.contextTime + dt;
      }
    }
    const latency = (ctx.outputLatency || 0) + (ctx.baseLatency || 0);
    return Math.max(0, ctx.currentTime - latency);
  }

  getPositionAtContextTime(ctxTime) {
    if (!this.activeBuffer) return 0;
    const duration = this.activeBuffer.duration;
    if (!this.segments || this.segments.length === 0) {
      return Math.min(this.pausedPosition, duration);
    }
    if (ctxTime <= this.segments[0].startCtxTime) {
      return Math.max(0, Math.min(this.segments[0].startOffset, duration));
    }
    let seg = this.segments[0];
    for (let i = this.segments.length - 1; i >= 0; i--) {
      if (this.segments[i].startCtxTime <= ctxTime) {
        seg = this.segments[i];
        break;
      }
    }
    const elapsed = (ctxTime - seg.startCtxTime) * seg.rate;
    const pos = seg.startOffset + elapsed;
    if (this.loop && duration > 0) {
      return ((pos % duration) + duration) % duration;
    }
    return Math.max(0, Math.min(pos, duration));
  }

  async play(buffer, { mode = 'reverse', offset = 0, rate = this.playbackRate, loop = this.loop } = {}) {
    if (!buffer) return;
    const reqId = ++this.playRequestId;
    const ctx = await this.ensureContext();
    if (reqId !== this.playRequestId) return;

    this.stopPlayback(false, { invalidatePending: false });

    const safeOffset = Math.max(0, Math.min(offset, Math.max(0, buffer.duration - 0.01)));
    const startAt = ctx.currentTime + 0.01;

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.playbackRate.value = rate;
    source.loop = loop;

    const gain = ctx.createGain();
    const targetGain = this.volume === 0 ? 0 : Math.max(0.0001, this.volume);
    gain.gain.setValueAtTime(this.volume === 0 ? 0 : 0.0001, startAt);
    gain.gain.linearRampToValueAtTime(targetGain, startAt + 0.012);

    const analyser = ctx.createAnalyser();
    analyser.fftSize = 1024;
    analyser.smoothingTimeConstant = 0.8;

    let compressor = null;
    source.connect(gain);
    if (typeof ctx.createDynamicsCompressor === 'function') {
      compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-3, startAt);
      compressor.knee.setValueAtTime(6, startAt);
      compressor.ratio.setValueAtTime(12, startAt);
      compressor.attack.setValueAtTime(0.003, startAt);
      compressor.release.setValueAtTime(0.1, startAt);
      gain.connect(compressor);
      compressor.connect(analyser);
    } else {
      gain.connect(analyser);
    }
    analyser.connect(ctx.destination);

    this.playbackSource = source;
    this.playbackGain = gain;
    this.playbackCompressor = compressor;
    this.playbackAnalyser = analyser;
    this.activeBuffer = buffer;
    this.playMode = mode;
    this.playbackRate = rate;
    this.loop = loop;
    this.playOffset = safeOffset;
    this.playContextTime = startAt;
    this.segments = [{ startCtxTime: startAt, startOffset: safeOffset, rate }];
    this.isPlaying = true;

    const finishPlayback = () => {
      if (this.playbackSource === source) {
        this.isPlaying = false;
        this.playbackSource = null;
        this.playbackCompressor = null;
        this.segments = [];
        this.pausedPosition = 0;
        this.endTimeoutId = null;
        if (typeof this.onPlaybackEnd === 'function') {
          this.onPlaybackEnd();
        }
      }
    };

    source.onended = () => {
      if (this.playbackSource !== source) return;
      const remainingMs = Math.max(0, Math.min(500, (ctx.currentTime - this.getAudibleContextTime()) * 1000));
      if (remainingMs > 8) {
        this.endTimeoutId = setTimeout(finishPlayback, remainingMs);
      } else {
        finishPlayback();
      }
    };

    source.start(startAt, safeOffset);
  }

  stopPlayback(resetPosition = true, { invalidatePending = true } = {}) {
    if (invalidatePending) {
      this.playRequestId += 1;
    }
    if (this.endTimeoutId !== null) {
      clearTimeout(this.endTimeoutId);
      this.endTimeoutId = null;
    }
    if (this.playbackSource) {
      if (!resetPosition) {
        this.pausedPosition = this.getCurrentPosition();
      } else {
        this.pausedPosition = 0;
      }
      const src = this.playbackSource;
      this.playbackSource = null;
      src.onended = null;
      try {
        src.stop();
        src.disconnect();
      } catch {}
    } else if (resetPosition) {
      this.pausedPosition = 0;
    }
    if (this.playbackGain) {
      try { this.playbackGain.disconnect(); } catch {}
      this.playbackGain = null;
    }
    if (this.playbackCompressor) {
      try { this.playbackCompressor.disconnect(); } catch {}
      this.playbackCompressor = null;
    }
    this.segments = [];
    this.isPlaying = false;
  }

  setVolume(vol) {
    const num = Number(vol);
    const clamped = Number.isFinite(num) ? Math.max(0, Math.min(3.0, num)) : 1.0;
    this.volume = clamped;
    if (this.isPlaying && this.playbackGain && this.ctx) {
      this.playbackGain.gain.setTargetAtTime(clamped, this.ctx.currentTime, 0.015);
    }
  }

  setPlaybackRate(newRate) {
    const clamped = Math.max(0.5, Math.min(2.0, Number(newRate) || 1.0));
    if (this.isPlaying && this.playbackSource && this.ctx) {
      const now = this.ctx.currentTime;
      const offsetAtNow = this.getPositionAtContextTime(now);
      this.segments.push({ startCtxTime: now, startOffset: offsetAtNow, rate: clamped });
      while (this.segments.length > 1 && this.segments[1].startCtxTime < now - 2.0) {
        this.segments.shift();
      }
      this.playOffset = offsetAtNow;
      this.playContextTime = now;
      this.playbackSource.playbackRate.setValueAtTime(clamped, now);
    }
    this.playbackRate = clamped;
  }

  setLoop(enabled) {
    this.loop = Boolean(enabled);
    if (this.playbackSource) {
      this.playbackSource.loop = this.loop;
    }
  }

  getCurrentPosition() {
    if (!this.activeBuffer) return 0;
    const duration = this.activeBuffer.duration;
    if (!this.isPlaying || !this.ctx) {
      return Math.min(this.pausedPosition, duration);
    }
    return this.getPositionAtContextTime(this.getAudibleContextTime());
  }

  getRecordingElapsed() {
    if (!this.isRecording) return 0;
    return (performance.now() - this.recordStartTime) / 1000;
  }

  getLiveTimeDomainData(targetArray) {
    const analyser = this.isRecording ? this.micAnalyser : this.playbackAnalyser;
    if (!analyser) return null;
    if (!targetArray || targetArray.length !== analyser.fftSize) {
      targetArray = new Float32Array(analyser.fftSize);
    }
    analyser.getFloatTimeDomainData(targetArray);
    return targetArray;
  }

  getLiveLevel() {
    const analyser = this.isRecording ? this.micAnalyser : (this.isPlaying ? this.playbackAnalyser : null);
    if (!analyser) return 0;
    if (!this.levelScratchBuf || this.levelScratchBuf.length !== analyser.fftSize) {
      this.levelScratchBuf = new Float32Array(analyser.fftSize);
    }
    const data = this.levelScratchBuf;
    analyser.getFloatTimeDomainData(data);
    let sumSq = 0;
    for (let i = 0; i < data.length; i++) {
      sumSq += data[i] * data[i];
    }
    const rms = Math.sqrt(sumSq / data.length);
    return Math.min(1, rms * 5.5);
  }

  /**
   * AudioBuffer를 16-bit PCM WAV Blob으로 인코딩
   */
  static encodeWav(audioBuffer) {
    const numChannels = audioBuffer.numberOfChannels;
    const sampleRate = audioBuffer.sampleRate;
    const format = 1; // PCM
    const bitDepth = 16;
    const bytesPerSample = bitDepth / 8;
    const blockAlign = numChannels * bytesPerSample;
    const numFrames = audioBuffer.length;
    const dataSize = numFrames * blockAlign;
    const buffer = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buffer);

    const writeString = (offset, str) => {
      for (let i = 0; i < str.length; i++) {
        view.setUint8(offset + i, str.charCodeAt(i));
      }
    };

    writeString(0, 'RIFF');
    view.setUint32(4, 36 + dataSize, true);
    writeString(8, 'WAVE');
    writeString(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, format, true);
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * blockAlign, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, bitDepth, true);
    writeString(36, 'data');
    view.setUint32(40, dataSize, true);

    const channels = [];
    for (let c = 0; c < numChannels; c++) {
      channels.push(audioBuffer.getChannelData(c));
    }

    let offset = 44;
    for (let i = 0; i < numFrames; i++) {
      for (let c = 0; c < numChannels; c++) {
        let sample = channels[c][i];
        sample = Math.max(-1, Math.min(1, sample));
        const int16 = sample < 0 ? sample * 0x8000 : sample * 0x7fff;
        view.setInt16(offset, int16, true);
        offset += 2;
      }
    }

    return new Blob([buffer], { type: 'audio/wav' });
  }
}
