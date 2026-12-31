// Capture mono PCM in small batches. The output stays silent.
class Capture extends AudioWorkletProcessor {
  constructor() {
    super();
    this.chunk = new Float32Array(1024);
    this.offset = 0;
  }
  process(inputs) {
    const input = inputs[0]?.[0];
    if (input)
      for (const sample of input) {
        this.chunk[this.offset++] = sample;
        if (this.offset === this.chunk.length) {
          this.port.postMessage(this.chunk);
          this.offset = 0;
        }
      }
    return true;
  }
}
registerProcessor("slovki-capture", Capture);
