import { swaraToIdealFreq } from "./index.js";
import { scheduleHarmoniumNote } from "../audio/harmoniumSynth.js";

let ctxRef = null;
let masterRef = null;
let cancelRef = null;
/** @type {Set<{ stop?: (when?: number) => void; addEventListener?: Function }>} */
const activeNodes = new Set();

function getCtx() {
  if (typeof window === "undefined") return null;
  if (!ctxRef || ctxRef.state === "closed") {
    ctxRef = new (window.AudioContext || window.webkitAudioContext)();
    masterRef = null;
  }
  return ctxRef;
}

function getMaster(ctx) {
  if (!masterRef) {
    masterRef = ctx.createGain();
    masterRef.gain.value = 0.68;
    masterRef.connect(ctx.destination);
  }
  return masterRef;
}

function stopActiveNodes() {
  activeNodes.forEach((node) => {
    try {
      node.stop?.(0);
    } catch {
      /* already stopped */
    }
  });
  activeNodes.clear();
}

/**
 * Play alankar swaras as harmonium-style reference tones.
 * @param {string[]} swaras
 * @param {number} saHz
 * @param {number} bpm
 * @param {{ onStep?: (index: number) => void, onComplete?: () => void }} [callbacks]
 */
export async function playAlankarReference(swaras, saHz, bpm, callbacks = {}) {
  stopAlankarReference();
  const ctx = getCtx();
  if (!ctx || !swaras?.length) return;

  await ctx.resume();
  const bus = getMaster(ctx);
  const beatSec = 60 / bpm;
  const noteDur = Math.min(beatSec * 0.86, 1.35);
  const startAt = ctx.currentTime + 0.08;
  const timeouts = [];

  swaras.forEach((sw, i) => {
    const when = startAt + i * beatSec;
    const freq = swaraToIdealFreq(sw, saHz);
    scheduleHarmoniumNote(ctx, bus, activeNodes, freq, when, noteDur);

    const delayMs = Math.max(0, (when - ctx.currentTime) * 1000);
    timeouts.push(setTimeout(() => callbacks.onStep?.(i), delayMs));
  });

  const totalMs = (swaras.length * beatSec + 0.3) * 1000;
  timeouts.push(
    setTimeout(() => {
      cancelRef = null;
      callbacks.onComplete?.();
    }, totalMs)
  );

  cancelRef = () => {
    timeouts.forEach(clearTimeout);
    stopActiveNodes();
    cancelRef = null;
  };
}

/** Play one harmonium reference swara (e.g. per-step hint). */
export function playHarmoniumSwara(sw, saHz, durationSec = 0.65) {
  const ctx = getCtx();
  if (!ctx || !sw) return Promise.resolve();
  return ctx.resume().then(() => {
    const freq = swaraToIdealFreq(sw, saHz);
    scheduleHarmoniumNote(ctx, getMaster(ctx), activeNodes, freq, ctx.currentTime + 0.02, durationSec);
  });
}

export function stopAlankarReference() {
  cancelRef?.();
  cancelRef = null;
  stopActiveNodes();
}

export function isReferencePlaying() {
  return cancelRef != null;
}
