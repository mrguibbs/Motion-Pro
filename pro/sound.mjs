// sound.mjs - every sound is synthesised here, from the film's own events. No samples, no API, no licence to check.
import fs from 'node:fs';
const SR = 48000, TAU = Math.PI * 2;
export function soundtrack(events, seconds, file) {
  const n = Math.ceil(seconds * SR), L = new Float32Array(n), R = new Float32Array(n), W = new Float32Array(n); let s = 11; const rnd = () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 2147483648 - 1;
  const put = (t, len, fn, gain, pan = 0, wet = 0) => { const a = Math.round(t * SR), m = Math.round(len * SR), l = Math.cos((pan + 1) * Math.PI / 4) * 1.41, r = Math.sin((pan + 1) * Math.PI / 4) * 1.41; for (let i = 0; i < m && a + i < n; i++) { if (a + i < 0) continue; const v = fn(i / SR, i / m) * gain * Math.min(1, i / 90, (m - i) / 500); L[a + i] += v * l; R[a + i] += v * r; W[a + i] += v * wet; } };
  // air: noise through a moving low-pass, rising and falling like something passing the listener
  const air = (t, len, g, side) => { let a = 0, b = 0; put(t, len, (x, u) => { const env = Math.sin(Math.PI * u ** .8) ** 2, k = .012 + .11 * env; a += (rnd() - a) * k; b += (a - b) * k; return b * env * 5; }, g, side, .25); };
  const thud = (t, g) => { put(t, .5, (x) => Math.sin(TAU * (44 * x + 1.7 * (1 - Math.exp(-x * 34)))) * Math.exp(-x * 8.5), .55 * g, 0, .08); put(t, .018, () => rnd(), .07 * g, 0, .3); };
  const tick = (t, g) => { const q = 1900 + 500 * rnd(); put(t, .02, (x) => Math.sin(TAU * q * x) * Math.exp(-x * 260), .13 * g, rnd() * .3, .2); };
  const chime = (t, g) => { const root = [440, 493.88, 587.33, 659.25][Math.floor(Math.abs(rnd()) * 3.99)]; [1, 1.5, 2.005, 3.01].forEach((m, i) => put(t + i * .018, 1.5, (x) => Math.sin(TAU * root * m * x) * Math.exp(-x * (3 + i * 1.4)), .06 * g / (1 + i * .55), (i % 2 ? .35 : -.35), .9)); };
  let last = -1; events.forEach((e, i) => { const g = e.gain ?? 1; if (e.type === 'fly') air(e.t, .95, .95 * g, i % 2 ? .4 : -.4); if (e.type === 'air') air(e.t, .5, .6 * g, 0); if (e.type === 'land' && e.t - last > .07) { thud(e.t, g); last = e.t; } if (e.type === 'tick') tick(e.t, g); if (e.type === 'chime') chime(e.t, g); });
  // a small room, so the hits sit on the stage and not in a void
  [[.0297, .74, 1], [.0371, .72, -1], [.0411, .7, 1], [.0437, .69, -1]].forEach(([d, fb, side]) => { const N = Math.round(d * SR), buf = new Float32Array(N); let lp = 0; for (let i = 0; i < n; i++) { const o = buf[i % N]; lp += (o - lp) * .4; buf[i % N] = W[i] + lp * fb; L[i] += o * (side > 0 ? .16 : .08); R[i] += o * (side > 0 ? .08 : .16); } });
  let b = 0; for (let i = 0; i < n; i++) { b += (rnd() - b) * .012; const v = b * .035 * Math.min(1, i / 4000, (n - i) / 6000); L[i] += v; R[i] += v; }
  let pk = 0; for (let i = 0; i < n; i++) { L[i] = Math.tanh(L[i] * 1.15); R[i] = Math.tanh(R[i] * 1.15); const f = Math.min(1, (n - i) / 2400); L[i] *= f; R[i] *= f; pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i])); } const g = .72 / (pk || 1), buf = Buffer.alloc(44 + n * 4);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + n * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) { buf.writeInt16LE(Math.round(L[i] * g * 32767), 44 + i * 4); buf.writeInt16LE(Math.round(R[i] * g * 32767), 46 + i * 4); } fs.writeFileSync(file, buf);
}
