// Small warm sounds made on the spot: a lyre, wood and low bells. Nothing is downloaded, and nothing depends on hearing them.
(() => {
  const VOLUME = 0.5;
  // A pentatonic scale from G3, so any notes that overlap still sound friendly.
  const NOTES = [196, 220, 246.94, 293.66, 329.63, 392, 440, 493.88, 587.33, 659.25, 783.99, 880];

  let audio = null, out = null, wet = null, wanted = true, broken = false, step = 0;
  const strings = new Map(), played = new Map();

  /** Opens the sound system the first time it is needed. Returns null when the browser has none. */
  function open() {
    if (audio || broken) return audio;
    try {
      const Audio = globalThis.AudioContext ?? globalThis.webkitAudioContext;
      audio = new Audio();
      const soft = audio.createBiquadFilter(), guard = audio.createDynamicsCompressor(), room = audio.createConvolver(), far = audio.createGain();
      soft.type = "lowpass";
      soft.frequency.value = 3400;
      guard.threshold.value = -16;
      guard.ratio.value = 6;
      out = audio.createGain();
      out.gain.value = wanted ? VOLUME : 0;
      wet = audio.createGain();
      far.gain.value = 0.32;
      room.buffer = hall();
      wet.connect(soft);
      wet.connect(room).connect(far).connect(soft);
      soft.connect(guard).connect(out).connect(audio.destination);
    } catch {
      broken = true;
      audio = null;
    }
    return audio;
  }

  /** The echo of a quiet stone room. */
  function hall() {
    const rate = audio.sampleRate, length = Math.floor(rate * 1.7), buffer = audio.createBuffer(2, length, rate);
    for (let side = 0; side < 2; side++) {
      const data = buffer.getChannelData(side);
      let last = 0;
      for (let i = 0; i < length; i++) {
        const t = i / length;
        last += (Math.random() * 2 - 1 - last) * (0.45 - 0.36 * t); // duller as it fades
        data[i] = last * (1 - t) ** 3 * Math.min(1, i / (rate * 0.012));
      }
    }
    return buffer;
  }

  /** One plucked gut string, worked out the way a real string rings, and kept for next time. */
  function string(pitch) {
    const key = Math.round(pitch);
    let buffer = strings.get(key);
    if (!buffer) {
      const rate = audio.sampleRate, period = rate / pitch, size = Math.floor(period), length = Math.floor(rate * 1.9);
      buffer = audio.createBuffer(1, length, rate);
      const data = buffer.getChannelData(0), line = new Float32Array(size);
      // A soft finger, not a pick: smooth the first push of the string.
      let last = 0;
      for (let i = 0; i < size * 3; i++) { last += (Math.random() * 2 - 1 - last) * 0.14; line[i % size] = last; }
      const middle = line.reduce((a, b) => a + b, 0) / size, top = line.reduce((a, b) => Math.max(a, Math.abs(b - middle)), 0.001);
      for (let i = 0; i < size; i++) line[i] = (line[i] - middle) / top;
      const keep = 0.9985 ** Math.max(1, 440 / pitch);
      for (let i = 0; i < length; i++) {
        const at = i % size, next = line[(at + 1) % size];
        data[i] = line[at] * Math.min(1, i / (rate * 0.003)) * Math.min(1, (length - i) / (rate * 0.2));
        line[at] = (line[at] * 0.5 + next * 0.5) * keep;
      }
      strings.set(key, buffer);
    }
    return buffer;
  }

  function pluck(pitch, wait, loud) {
    const source = audio.createBufferSource(), level = audio.createGain();
    source.buffer = string(pitch);
    // The string is a whole number of samples long and rings half a sample short; this puts it exactly in tune.
    source.playbackRate.value = (pitch * (Math.floor(audio.sampleRate / pitch) - 0.5)) / audio.sampleRate;
    level.gain.value = loud;
    source.connect(level).connect(wet);
    source.start(audio.currentTime + wait);
  }

  /** One pure tone that swells in for `rise` seconds and fades over `fall`. */
  function tone(pitch, wait, loud, rise, fall, slide = pitch) {
    const wave = audio.createOscillator(), level = audio.createGain(), at = audio.currentTime + wait;
    wave.frequency.setValueAtTime(pitch, at);
    if (slide !== pitch) wave.frequency.exponentialRampToValueAtTime(slide, at + fall * 0.6);
    level.gain.setValueAtTime(0.0001, at);
    level.gain.exponentialRampToValueAtTime(loud, at + rise);
    level.gain.exponentialRampToValueAtTime(0.0001, at + rise + fall);
    wave.connect(level).connect(wet);
    wave.start(at);
    wave.stop(at + rise + fall + 0.05);
  }

  /** A low bell across a valley. */
  function bell(pitch, wait, loud) {
    for (const [part, share, fall] of [[0.5, 0.5, 3.2], [1, 1, 2.6], [2, 0.42, 1.7], [2.4, 0.2, 1.2], [3, 0.14, 0.9], [4.2, 0.06, 0.5]]) tone(pitch * part, wait, loud * share, 0.012, fall);
  }

  /** Knuckles on olive wood. */
  function wood(pitch, wait, loud) {
    tone(pitch, wait, loud, 0.003, 0.09, pitch * 0.72);
    tone(pitch * 2.7, wait, loud * 0.25, 0.002, 0.035);
  }

  const SOUNDS = {
    /** Climbs a little with each right answer, then starts again. */
    right() {
      const from = [3, 4, 5, 6, 7][step++ % 5];
      pluck(NOTES[from], 0, 0.42);
      pluck(NOTES[from + 2], 0.09, 0.4);
    },
    rare() {
      [3, 5, 7, 8, 10].forEach((n, i) => pluck(NOTES[n], i * 0.085, 0.4 - i * 0.02));
      bell(NOTES[3], 0.3, 0.1);
    },
    /** Not a buzzer: two soft knocks. */
    no() {
      wood(250, 0, 0.26);
      wood(205, 0.13, 0.22);
    },
    tick() { wood(560, 0, 0.17); },
    start() {
      [0, 3, 5].forEach((n, i) => pluck(NOTES[n], i * 0.13, 0.42));
      bell(NOTES[0], 0.02, 0.09);
    },
    /** A full basket set down on the grass. */
    basket() {
      wood(150, 0, 0.34);
      wood(330, 0.035, 0.07);
      pluck(NOTES[5], 0.1, 0.34);
      pluck(NOTES[7], 0.19, 0.32);
    },
    finish() {
      [0, 3, 5, 6, 7, 8, 10, 11].forEach((n, i) => pluck(NOTES[n], i * 0.12, 0.4 - i * 0.015));
      [[0, 0.05], [3, 1.05], [5, 1.1]].forEach(([n, wait]) => bell(NOTES[n], wait, 0.12));
      [5, 7, 8].forEach((n) => pluck(NOTES[n], 1.35, 0.26));
    },
    /** Calling people together. */
    gather() {
      bell(NOTES[0], 0, 0.2);
      bell(NOTES[3], 1.15, 0.16);
      pluck(NOTES[3], 0.55, 0.22);
      pluck(NOTES[5], 1.7, 0.22);
    },
  };

  function make(name) {
    const now = performance.now();
    // A room answering all at once should not turn into a rattle.
    if (now - (played.get(name) ?? -1000) < 55) return;
    played.set(name, now);
    try { SOUNDS[name](); } catch { /* the game never needs sound */ }
  }

  /** Plays right, rare, no, tick, start, basket, finish or gather. Does nothing if sound is off or not allowed yet. */
  function play(name) {
    if (!wanted || !Object.hasOwn(SOUNDS, name) || !open()) return;
    if (audio.state === "running") { make(name); return; }
    // The browser is waiting for a tap or key. If it lets us in at once, play; if later, the moment has passed.
    const asked = performance.now();
    try { audio.resume().then(() => { if (wanted && performance.now() - asked < 400) make(name); }, () => {}); } catch { /* still blocked */ }
  }

  /** Turns sound on or off, fading what is already playing. */
  function on(yes) {
    wanted = Boolean(yes);
    if (!audio) return;
    try { out.gain.setTargetAtTime(wanted ? VOLUME : 0, audio.currentTime, 0.06); } catch { /* nothing to turn down */ }
  }

  globalThis.LF_SOUNDS = { play, on };
})();
