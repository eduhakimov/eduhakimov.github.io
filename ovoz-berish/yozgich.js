class Yozgich extends AudioWorkletProcessor {
  process(k) { const x = k[0] && k[0][0]; if (x && x.length) this.port.postMessage(x.slice(0)); return true; }
}
registerProcessor('yozgich', Yozgich);
