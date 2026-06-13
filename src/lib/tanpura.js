/**
 * Hindustani tanpura synthesis — full Pa–Sa–Sa–Sa or single-note shruti drone
 * Karplus-Strong plucked strings + jawari buzz + reverb + analyser tap
 */

import { SWARAS } from "@/lib/pitch";

export const TANPURA_MODES = [
  { id: "full", label: "Full tanpura", desc: "Pa — Sa — Sa — Sa" },
  { id: "single", label: "Single note", desc: "Shruti on one swara" },
];

export const ROOM_PRESETS = [
  { id: "studio", label: "Studio", wet: 0.28, decaySec: 2.0 },
  { id: "temple", label: "Temple", wet: 0.52, decaySec: 3.8 },
  { id: "hall", label: "Concert hall", wet: 0.42, decaySec: 4.5 },
];

export const DEFAULT_STRING_CONTROLS = [
  { id: "pa", label: "Pa", volume: 0.55, fineCents: 0, muted: false },
  { id: "sa1", label: "Sa", volume: 0.5, fineCents: 0, muted: false },
  { id: "sa2", label: "Sa", volume: 0.48, fineCents: 0, muted: false },
  { id: "tar", label: "Sa ↑", volume: 0.38, fineCents: 0, muted: false },
];

export const DEFAULT_TANPURA_SETTINGS = {
  mode: "full",
  singleSemitone: 0,
  volume: 0.85,
  jawari: 0.42,
  room: "studio",
  loop: true,
  stringControls: DEFAULT_STRING_CONTROLS,
};

export { SWARAS as TANPURA_SWARAS };

export function swaraFrequency(saHz, semitoneIndex) {
  return saHz * Math.pow(2, semitoneIndex / 12);
}

export function applyFineCents(hz, cents) {
  return hz * Math.pow(2, (cents || 0) / 1200);
}

function cloneStringControls(controls) {
  return (controls || DEFAULT_STRING_CONTROLS).map((s) => ({ ...s }));
}

function makeJawariCurve(amount = 0.35) {
  const n = 4096;
  const curve = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = (i * 2) / n - 1;
    curve[i] = ((1 + amount) * x) / (1 + amount * Math.abs(x));
  }
  return curve;
}

function createReverbImpulse(ctx, decaySec) {
  const rate = ctx.sampleRate;
  const len = Math.floor(rate * decaySec);
  const impulse = ctx.createBuffer(2, len, rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.2) * 0.4;
    }
  }
  return impulse;
}

function pluckString(ctx, bus, freq, when, decaySec, volume) {
  if (!volume || volume <= 0.001 || !freq) return [];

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

function pluckPair(ctx, master, reverbSend, freq, when, decay, vol, reverbWet) {
  if (!vol || vol <= 0.001) return [];
  return [
    ...pluckString(ctx, master, freq, when, decay, vol),
    ...pluckString(ctx, reverbSend, freq, when, decay, vol * reverbWet),
  ];
}

export function createTanpuraEngine() {
  let ctx = null;
  let master = null;
  let reverbSend = null;
  let reverbWet = null;
  let convolver = null;
  let jawari = null;
  let analyser = null;
  let outputGain = null;
  let nodes = [];
  let playing = false;
  let saHz = 147;
  let mode = "full";
  let singleSemitone = 0;
  let jawariAmount = 0.42;
  let roomId = "studio";
  let loopEnabled = true;
  let stringControls = cloneStringControls(DEFAULT_STRING_CONTROLS);
  let onPluckCallback = null;
  let timer = null;
  let nextTime = 0;
  let cycleLen = 5.8;

  function getStringControl(id) {
    return stringControls.find((s) => s.id === id) || { volume: 0, fineCents: 0, muted: true };
  }

  function stringVol(id) {
    const s = getStringControl(id);
    return s.muted ? 0 : s.volume;
  }

  function emitPluck(stringId) {
    onPluckCallback?.({ stringId, at: Date.now() });
  }

  function baseFreqs(sa) {
    return {
      pa: sa * 0.75,
      sa1: sa,
      sa2: sa * 1.003,
      tar: sa * 2,
    };
  }

  function freqForString(id, bases) {
    const s = getStringControl(id);
    return applyFineCents(bases[id], s.fineCents);
  }

  function scheduleFullTanpura(when) {
    const bases = baseFreqs(saHz);
    const decay = 9;
    const gap = 0.95;
    const wet = ROOM_PRESETS.find((r) => r.id === roomId)?.wet ?? 0.32;

    const sequence = [
      { id: "pa", t: when, f: freqForString("pa", bases) },
      { id: "sa1", t: when + gap, f: freqForString("sa1", bases) },
      { id: "sa2", t: when + gap * 2, f: freqForString("sa2", bases) },
      { id: "tar", t: when + gap * 3, f: freqForString("tar", bases) },
    ];

    sequence.forEach(({ id, t, f }) => {
      const vol = stringVol(id) * (id === "tar" ? 1 : 1);
      const d = id === "tar" ? decay * 0.85 : decay;
      if (vol > 0.001) {
        nodes.push(...pluckPair(ctx, master, reverbSend, f, t, d, vol, wet));
        const delayMs = Math.max(0, (t - ctx.currentTime) * 1000);
        setTimeout(() => emitPluck(id), delayMs);
      }
    });

    return when + cycleLen;
  }

  function scheduleSingleNote(when) {
    const freq = applyFineCents(swaraFrequency(saHz, singleSemitone), getStringControl("sa1").fineCents);
    const vol = stringVol("sa1") || 0.62;
    const decay = 14;
    const wet = ROOM_PRESETS.find((r) => r.id === roomId)?.wet ?? 0.32;
    nodes.push(...pluckPair(ctx, master, reverbSend, freq, when, decay, vol, wet));
    const delayMs = Math.max(0, (when - ctx.currentTime) * 1000);
    setTimeout(() => emitPluck("sa1"), delayMs);
    return when + 3.2;
  }

  function schedulePluck(when) {
    if (!loopEnabled) return when + 9999;
    return mode === "single" ? scheduleSingleNote(when) : scheduleFullTanpura(when);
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

  function applyRoom() {
    if (!convolver || !ctx || !reverbWet) return;
    const preset = ROOM_PRESETS.find((r) => r.id === roomId) || ROOM_PRESETS[0];
    convolver.buffer = createReverbImpulse(ctx, preset.decaySec);
    reverbWet.gain.value = preset.wet;
  }

  function applyJawari() {
    if (jawari) jawari.curve = makeJawariCurve(jawariAmount);
  }

  async function bootContext(hz, volume) {
    saHz = hz;
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    await ctx.resume();

    master = ctx.createGain();
    master.gain.value = 1;

    jawari = ctx.createWaveShaper();
    applyJawari();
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

    reverbSend = ctx.createGain();
    reverbSend.gain.value = 1;
    convolver = ctx.createConvolver();
    reverbWet = ctx.createGain();
    reverbSend.connect(convolver);
    convolver.connect(reverbWet);
    reverbWet.connect(master);
    applyRoom();

    analyser = ctx.createAnalyser();
    analyser.fftSize = 2048;
    analyser.smoothingTimeConstant = 0.75;

    outputGain = ctx.createGain();
    outputGain.gain.value = volume;

    master.connect(outputGain);
    outputGain.connect(jawari);
    jawari.connect(body);
    body.connect(shelf);
    shelf.connect(analyser);
    analyser.connect(ctx.destination);
  }

  function mergeOptions(options) {
    if (options.mode === "single" || options.mode === "full") mode = options.mode;
    if (Number.isFinite(options.singleSemitone)) singleSemitone = options.singleSemitone;
    if (Number.isFinite(options.jawari)) jawariAmount = options.jawari;
    if (options.room) roomId = options.room;
    if (typeof options.loop === "boolean") loopEnabled = options.loop;
    if (options.stringControls) stringControls = cloneStringControls(options.stringControls);
    cycleLen = mode === "single" ? 3.2 : 5.8;
  }

  return {
    async start(hz = 147, volume = 0.85, options = {}) {
      if (playing) return;
      mergeOptions(options);
      await bootContext(hz, volume);
      playing = true;
      nodes = [];
      nextTime = ctx.currentTime + 0.05;
      lookahead();
    },

    async restart(hz, volume = 0.85, options = {}) {
      const saved = {
        mode,
        singleSemitone,
        jawari: jawariAmount,
        room: roomId,
        loop: loopEnabled,
        stringControls,
        ...options,
      };
      this.stop();
      await this.start(hz, volume, saved);
    },

    setVolume(v) {
      if (outputGain) outputGain.gain.value = v;
    },

    setSa(hz) {
      saHz = hz;
    },

    setJawari(amount) {
      jawariAmount = amount;
      applyJawari();
    },

    setRoom(id) {
      roomId = id;
      applyRoom();
    },

    setLoop(on) {
      loopEnabled = on;
    },

    setStringControls(controls) {
      stringControls = cloneStringControls(controls);
    },

    setOnPluck(fn) {
      onPluckCallback = fn;
    },

    getAnalyser() {
      return analyser;
    },

    getAudioContext() {
      return ctx;
    },

    getConfig() {
      return {
        mode,
        singleSemitone,
        saHz,
        jawari: jawariAmount,
        room: roomId,
        loop: loopEnabled,
        stringControls,
      };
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
      reverbWet = null;
      convolver = null;
      jawari = null;
      analyser = null;
      outputGain = null;
    },

    isPlaying() {
      return playing;
    },
  };
}

let sharedEngine = null;

/** Single app-wide tanpura engine — survives tab / screen changes. */
export function getTanpuraEngine() {
  if (!sharedEngine) sharedEngine = createTanpuraEngine();
  return sharedEngine;
}
