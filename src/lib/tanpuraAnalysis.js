/**
 * Extract harmonic amplitudes from FFT magnitude data.
 * @param {Uint8Array} freqData
 * @param {number} sampleRate
 * @param {number} fftSize
 * @param {number} fundamentalHz
 * @param {number} [harmonicCount=8]
 */
export function extractHarmonics(freqData, sampleRate, fftSize, fundamentalHz, harmonicCount = 8) {
  if (!fundamentalHz || fundamentalHz < 50) return [];

  const binWidth = sampleRate / fftSize;
  const harmonics = [];

  for (let h = 1; h <= harmonicCount; h++) {
    const targetHz = fundamentalHz * h;
    const centerBin = Math.round(targetHz / binWidth);
    let peak = 0;
    for (let b = centerBin - 1; b <= centerBin + 1; b++) {
      if (b >= 0 && b < freqData.length) peak = Math.max(peak, freqData[b]);
    }
    harmonics.push({
      n: h,
      hz: Math.round(targetHz),
      amp: peak / 255,
    });
  }

  const maxAmp = Math.max(...harmonics.map((x) => x.amp), 0.01);
  return harmonics.map((x) => ({ ...x, norm: x.amp / maxAmp }));
}

/**
 * Map frequency to canvas X (log-ish scale for tanpura range ~100-800 Hz).
 */
export function freqToSpectrogramX(freq, width, minHz = 80, maxHz = 900) {
  const logMin = Math.log(minHz);
  const logMax = Math.log(maxHz);
  const logF = Math.log(Math.max(minHz, Math.min(maxHz, freq)));
  return ((logF - logMin) / (logMax - logMin)) * width;
}

/** Heat color for spectrogram intensity 0–1 */
export function spectrogramColor(intensity) {
  const t = Math.min(1, Math.max(0, intensity));
  const r = Math.round(40 + t * 160);
  const g = Math.round(20 + t * 126);
  const b = Math.round(10 + t * 32);
  return `rgb(${r},${g},${b})`;
}
