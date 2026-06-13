/**
 * Harmonium-style reed note — layered partials, reed chiff, slight beating.
 * Used for alankar / sargam reference (practice aid, not concert quality).
 */

/** @typedef {AudioNode & { stop?: (when?: number) => void }} StoppableNode */

/** @param {StoppableNode} node */
export function trackHarmoniumNode(node, activeNodes) {
  activeNodes.add(node);
  node.addEventListener?.("ended", () => activeNodes.delete(node));
}

/**
 * @param {AudioContext} ctx
 * @param {AudioNode} bus
 * @param {Set<StoppableNode>} activeNodes
 * @param {number} freq
 * @param {number} when
 * @param {number} duration
 */
export function scheduleHarmoniumNote(ctx, bus, activeNodes, freq, when, duration) {
  if (!freq || freq < 20) return;

  const attack = 0.035;
  const release = Math.min(0.14, duration * 0.18);
  const sustainEnd = Math.max(when + attack, when + duration - release);

  const mix = ctx.createGain();
  mix.gain.setValueAtTime(0.001, when);
  mix.gain.linearRampToValueAtTime(0.36, when + attack);
  mix.gain.setValueAtTime(0.3, sustainEnd);
  mix.gain.exponentialRampToValueAtTime(0.001, when + duration);

  /** Reed partials — odd-heavy spectrum like free reeds */
  const partials = [
    [1, 1.0],
    [2, 0.48],
    [3, 0.38],
    [4, 0.2],
    [5, 0.14],
    [6, 0.08],
  ];

  partials.forEach(([n, amp]) => {
    [-0.0015, 0.0015].forEach((detuneRatio) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq * n * (1 + detuneRatio), when);
      trackHarmoniumNode(osc, activeNodes);

      const g = ctx.createGain();
      g.gain.value = (amp * 0.42) / partials.length;

      osc.connect(g);
      g.connect(mix);
      osc.start(when);
      osc.stop(when + duration + 0.06);
    });
  });

  const chiffLen = Math.ceil(ctx.sampleRate * 0.07);
  const chiffBuf = ctx.createBuffer(1, chiffLen, ctx.sampleRate);
  const chiffData = chiffBuf.getChannelData(0);
  for (let i = 0; i < chiffLen; i++) {
    chiffData[i] = (Math.random() * 2 - 1) * (1 - i / chiffLen);
  }

  const chiff = ctx.createBufferSource();
  chiff.buffer = chiffBuf;
  trackHarmoniumNode(chiff, activeNodes);

  const chiffFilter = ctx.createBiquadFilter();
  chiffFilter.type = "bandpass";
  chiffFilter.frequency.setValueAtTime(Math.min(freq * 2.8, 2400), when);
  chiffFilter.Q.value = 1.4;

  const chiffGain = ctx.createGain();
  chiffGain.gain.setValueAtTime(0.14, when);
  chiffGain.gain.exponentialRampToValueAtTime(0.001, when + 0.055);

  chiff.connect(chiffFilter);
  chiffFilter.connect(chiffGain);
  chiffGain.connect(mix);
  chiff.start(when);
  chiff.stop(when + 0.08);

  const cabinet = ctx.createBiquadFilter();
  cabinet.type = "lowpass";
  cabinet.frequency.setValueAtTime(Math.min(freq * 10, 4500), when);
  cabinet.Q.value = 0.35;

  const tremolo = ctx.createOscillator();
  tremolo.type = "sine";
  tremolo.frequency.setValueAtTime(5.2, when);
  trackHarmoniumNode(tremolo, activeNodes);

  const tremDepth = ctx.createGain();
  tremDepth.gain.setValueAtTime(0.028, when);

  const tremOut = ctx.createGain();
  tremOut.gain.setValueAtTime(1, when);

  tremolo.connect(tremDepth);
  tremDepth.connect(tremOut.gain);

  mix.connect(cabinet);
  cabinet.connect(tremOut);
  tremOut.connect(bus);

  tremolo.start(when);
  tremolo.stop(when + duration + 0.06);
}
