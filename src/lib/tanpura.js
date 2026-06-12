/**
 * Hindustani tanpura synthesis — Pa, Sa, Sa, Sā (taar)
 * Karplus-Strong plucked strings + jawari buzz + reverb
 */

function makeJawariCurve(amount = 0.35) {
  const n = 4096;
  const curve = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = (i * 2) / n - 1;
    curve[i] = ((1 + amount) * x) / (1 + amount * Math.abs(x));
  }
  return curve;
}

function createReverbSend(ctx, destination) {
  const send = ctx.createGain();
  send.gain.value = 1;
  const convolver = ctx.createConvolver();
  const rate = ctx.sampleRate;
  const len = rate * 2.2;
  const impulse = ctx.createBuffer(2, len, rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.2) * 0.4;
    }
  }
  convolver.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.32;
  send.connect(convolver);
  convolver.connect(wet);
  wet.connect(destination);
  return send;
}

/** Karplus-Strong plucked string — much closer to real tanpura than sine waves */
function pluckString(ctx, bus, freq, when, decaySec, volume) {
  const sr = ctx.sampleRate;
  const period = Math.max(2, Math.round(sr / freq));
  const len = Math.min(Math.round(decaySec * sr), 65536);
  const buf = ctx.createBuffer(1, len, sr);
  const d = buf.getChannelData(0);

  for (let i = 0; i < period; i++) {
    d[i] = (Math.random() * 2 - 1) * (1 - i / period);
  }
  const damp = 0.996 - Math.min(0.003, freq / sr / 8);
  for (let i = period; i < len; i++) {
    d[i] = damp * 0.5 * (d[i - period] + d[i - period + 1]);
  }

  const src = ctx.createBufferSource();
  src.buffer = buf;

  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.setValueAtTime(Math.min(freq * 6, 3200), when);
  lp.Q.value = 0.7;

  const g = ctx.createGain();
  g.gain.setValueAtTime(0.001, when);
  g.gain.exponentialRampToValueAtTime(Math.max(volume, 0.001), when + 0.04);
  g.gain.exponentialRampToValueAtTime(0.001, when + decaySec);

  src.connect(lp);
  lp.connect(g);
  g.connect(bus);
  src.start(when);
  src.stop(when + decaySec + 0.05);

  return [src, lp, g];
}

export function createTanpuraEngine() {
  let ctx = null;
  let master = null;
  let reverbSend = null;
  let outputGain = null;
  let nodes = [];
  let playing = false;
  let saHz = 147;
  let timer = null;
  let nextTime = 0;
  let cycleLen = 5.8;

  // Hindustani male tanpura: mandra Pa, madhya Sa, madhya Sa (detuned), taar Sa
  function stringFreqs(sa) {
    return {
      mandraPa: sa * 0.75, // Pa below madhya Sa (classic bass drone)
      madhyaSa: sa,
      madhyaSa2: sa * 1.003, // slight jivari beat between twin Sa strings
      taarSa: sa * 2,
    };
  }

  function schedulePluck(when) {
    const f = stringFreqs(saHz);
  const decay = 9;
    const gap = 0.95;

    nodes.push(
      ...pluckString(ctx, master, f.mandraPa, when, decay, 0.55),
      ...pluckString(ctx, reverbSend, f.mandraPa, when, decay, 0.35),
      ...pluckString(ctx, master, f.madhyaSa, when + gap, decay, 0.5),
      ...pluckString(ctx, reverbSend, f.madhyaSa, when + gap, decay, 0.32),
      ...pluckString(ctx, master, f.madhyaSa2, when + gap * 2, decay, 0.48),
      ...pluckString(ctx, reverbSend, f.madhyaSa2, when + gap * 2, decay, 0.3),
      ...pluckString(ctx, master, f.taarSa, when + gap * 3, decay * 0.85, 0.38),
      ...pluckString(ctx, reverbSend, f.taarSa, when + gap * 3, decay * 0.85, 0.25)
    );

    return when + cycleLen;
  }

  function pruneNodes() {
    nodes = nodes.filter((n) => {
      try {
        return n.context?.state === "running";
      } catch {
        return false;
      }
    });
  }

  function lookahead() {
    if (!playing || !ctx) return;
    pruneNodes();
    while (nextTime < ctx.currentTime + 1.2) {
      nextTime = schedulePluck(nextTime);
    }
    timer = setTimeout(lookahead, 120);
  }

  return {
    async start(hz = 147, volume = 0.85) {
      if (playing) return;
      saHz = hz;
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      await ctx.resume();

      master = ctx.createGain();
      master.gain.value = 1;

      const jawari = ctx.createWaveShaper();
      jawari.curve = makeJawariCurve(0.42);
      jawari.oversample = "4x";

      const body = ctx.createBiquadFilter();
      body.type = "peaking";
      body.frequency.value = hz * 2;
      body.Q.value = 1.2;
      body.gain.value = 4;

      const shelf = ctx.createBiquadFilter();
      shelf.type = "lowshelf";
      shelf.frequency.value = hz;
      shelf.gain.value = 3;

      reverbSend = createReverbSend(ctx, master);

      outputGain = ctx.createGain();
      outputGain.gain.value = volume;

      master.connect(outputGain);
      outputGain.connect(jawari);
      jawari.connect(body);
      body.connect(shelf);
      shelf.connect(ctx.destination);

      playing = true;
      nodes = [];
      nextTime = ctx.currentTime + 0.05;
      lookahead();
    },

    async restart(hz, volume = 0.85) {
      this.stop();
      await this.start(hz, volume);
    },

    setVolume(v) {
      if (outputGain) outputGain.gain.value = v;
    },

    stop() {
      playing = false;
      if (timer) clearTimeout(timer);
      timer = null;
      nodes.forEach((n) => {
        try {
          n.stop?.();
          n.disconnect?.();
        } catch {
          /* ok */
        }
      });
      nodes = [];
      if (ctx) {
        ctx.close();
        ctx = null;
      }
      master = null;
      reverbSend = null;
      outputGain = null;
    },

    isPlaying() {
      return playing;
    },

    setSa(hz) {
      saHz = hz;
    },
  };
}
