/* Mikrofon oqimini bo'lak-bo'lak va aniq vaqti bilan asosiy ipga uzatadi */
class Yozgich extends AudioWorkletProcessor {
  constructor() { super(); this.b = new Float32Array(1024); this.n = 0; this.t = 0; }
  process(k) {
    const x = k[0] && k[0][0]; if (!x || !x.length) return true;
    if (!this.n) this.t = currentTime;
    this.b.set(x, this.n); this.n += x.length;
    if (this.n >= 1024) { const c = this.b.slice(0, this.n); this.port.postMessage({ t: this.t, x: c }, [c.buffer]); this.n = 0; }
    return true;
  }
}
registerProcessor('yozgich', Yozgich);
