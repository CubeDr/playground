class PcmRecorderProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.chunkSize = 2048;
    this.active = true;
    this.channelCount = 0;
    this.buffers = [];
    this.bufferedFrames = 0;

    this.port.onmessage = (event) => {
      if (event.data && event.data.type === 'stop') {
        this.active = false;
        this.flush();
        this.port.postMessage({ type: 'stopped' });
      }
    };
  }

  initBuffers(count) {
    this.channelCount = Math.max(1, Math.min(2, count));
    this.buffers = Array.from({ length: this.channelCount }, () => new Float32Array(this.chunkSize));
    this.bufferedFrames = 0;
  }

  flush() {
    if (this.bufferedFrames === 0 || this.channelCount === 0) return;
    const channels = this.buffers.map((buf) => buf.slice(0, this.bufferedFrames));
    const transfers = channels.map((arr) => arr.buffer);
    this.port.postMessage({ type: 'chunk', channels }, transfers);
    this.bufferedFrames = 0;
  }

  process(inputs) {
    if (!this.active) return false;

    const input = inputs[0];
    if (!input || input.length === 0 || !input[0] || input[0].length === 0) {
      return true;
    }

    if (this.channelCount === 0) {
      this.initBuffers(input.length);
    }

    const frameCount = input[0].length;
    let srcOffset = 0;

    while (srcOffset < frameCount) {
      const space = this.chunkSize - this.bufferedFrames;
      const toCopy = Math.min(space, frameCount - srcOffset);

      for (let ch = 0; ch < this.channelCount; ch++) {
        const src = input[ch] || input[0];
        this.buffers[ch].set(src.subarray(srcOffset, srcOffset + toCopy), this.bufferedFrames);
      }

      this.bufferedFrames += toCopy;
      srcOffset += toCopy;

      if (this.bufferedFrames >= this.chunkSize) {
        this.flush();
      }
    }

    return true;
  }
}

registerProcessor('pcm-recorder-processor', PcmRecorderProcessor);
