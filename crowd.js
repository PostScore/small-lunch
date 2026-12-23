// The hillside by the Sea of Galilee: 5,000 people in groups on the grass, twelve disciples, boats and baskets.
// We look out from where Jesus stands, so He is never drawn. Everyone is painted once and kept; each frame only
// moves the few things that move.
(() => {
  const CROWD = 5000, SIDE = CROWD / 2, TAU = Math.PI * 2;
  const HUNGRY = 0, FED = 1, EATING = 2, JOY = 3;
  // Kinds of people. From CHILD on they are drawn smaller.
  const SCARF = 0, VEIL = 1, BEARD = 2, ELDER = 3, SHAWL = 4, YOUTH = 5, CHILD = 6, GIRL = 7;

  // Robe, mantle, head cloth.
  const DYES = [
    ["#fff0c9", "#d9583b", "#fff8e6"], ["#ffc23d", "#a8481f", "#fff1cf"], ["#ee6a45", "#ffe2a6", "#ffc95c"],
    ["#4fb3c4", "#fff0c4", "#2f8ea3"], ["#d64a5e", "#ffd27a", "#f8c9b0"], ["#7fb0ea", "#fff4d6", "#ffffff"],
    ["#fffaf0", "#3f8fbd", "#8fd0e6"], ["#ff9440", "#fff0cf", "#d9583b"], ["#c77bb8", "#ffe0b8", "#f9dcea"],
    ["#f6a3a0", "#9c4a6b", "#b85f86"], ["#e0b27a", "#c2452f", "#f7e3bd"], ["#9a86d6", "#ffd98f", "#7a68c4"],
  ];
  // Friends and family sit together, so each group leans towards a few of these.
  const FAMILIES = [[1, 7, 0, 10, 2], [4, 9, 0, 8, 1], [3, 5, 6, 0, 11], [6, 2, 0, 3, 10], [8, 11, 6, 9, 5], [2, 4, 1, 6, 7]];
  const SKINS = ["#c98d62", "#b67a50", "#a0683f", "#d6a077", "#8d5836"];
  const HAIR = ["#3a2519", "#54331f", "#261a15", "#6b4126"];
  const DISCIPLES = [
    ["#fdf1d2", "#c2452f", BEARD], ["#3f8fb0", "#fbe6b4", SCARF], ["#d9633c", "#fff0cf", BEARD], ["#f3c049", "#7a3f26", YOUTH],
    ["#fff8ea", "#4d7fb0", ELDER], ["#a65278", "#ffe1ad", BEARD], ["#e8a24a", "#fff6df", SCARF], ["#5f9fae", "#ffe9bd", YOUTH],
    ["#f7e2b2", "#8a4a78", BEARD], ["#c94f45", "#fce6b8", SCARF], ["#fff3d8", "#c9822f", BEARD], ["#7d93cf", "#fff2d3", ELDER],
  ];
  const DAY = {
    sky: ["#8fcbe0", "#c9e6e4", "#fdf0cf"], cloud: "#ffffff", farHill: "#b3cfd2", hill: "#9dc0b4", town: "#fff8e8",
    lake: ["#a9dbe4", "#4fa6bf"], glint: "#ffffff", shore: "#ecd9a4",
    grass: ["#b3cf6d", "#77b04c", "#3f8740"], ridge: "#d3e08a", shade: "#2c6b3a", tree: ["#5f8f4c", "#3f7341"], path: "#ead9a0", veil: 0,
  };
  const DUSK = {
    sky: ["#c3c4e0", "#fbd2b4", "#ffc56e"], cloud: "#ffe3c2", farHill: "#efc59c", hill: "#d8ac80", town: "#fff0c0",
    lake: ["#f6d3a4", "#b79fb4"], glint: "#fff0b8", shore: "#f3c884",
    grass: ["#e0b856", "#a59a43", "#4a6f38"], ridge: "#ffe08a", shade: "#2f4a33", tree: ["#8a7f3f", "#56642f"], path: "#f4cf85", veil: 0.075,
  };

  // The same crowd every time: a small repeatable random number maker.
  function seeded(seed) {
    return () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
  const smooth = (a, b, n) => { const t = clamp((n - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const mixes = new Map();
  /** Blends two #rrggbb colours. */
  function mix(a, b, t) {
    const key = a + b + t;
    let out = mixes.get(key);
    if (!out) {
      const x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16);
      const part = (shift) => Math.round(((x >> shift) & 255) * (1 - t) + ((y >> shift) & 255) * t);
      out = `#${((1 << 24) | (part(16) << 16) | (part(8) << 8) | part(0)).toString(16).slice(1)}`;
      if (mixes.size > 4000) mixes.clear();
      mixes.set(key, out);
    }
    return out;
  }
  const deep = (c, t) => mix(c, "#4a2030", t), light = (c, t) => mix(c, "#fffbe8", t);
  const clear = (hex, alpha) => hex + Math.round(clamp(alpha, 0, 1) * 255).toString(16).padStart(2, "0");

  /** What one person wears. Hungry people are the same people in shade. */
  function clothes(robe, wrap, cloth, skin, hair, dim) {
    const c = { robe, wrap, cloth, skin, hair };
    if (dim) {
      // Twilight blues, light clothes still lighter than dark ones, with a trace of each one's own colour.
      for (const k of ["robe", "wrap", "cloth"]) {
        const n = parseInt(c[k].slice(1), 16), bright = (0.3 * (n >> 16) + 0.59 * ((n >> 8) & 255) + 0.11 * (n & 255)) / 255;
        c[k] = mix(mix("#1c3260", "#7f9cc9", clamp(bright * 1.5 - 0.5, 0, 1)), c[k], 0.17);
      }
      c.skin = mix(skin, "#33426b", 0.4);
      c.hair = mix(hair, "#1f3058", 0.5);
    }
    return c;
  }

  // ---------------------------------------------------------------- People, drawn one unit tall with their seat at 0,0

  function head(g, c, kind, turn, mood, fine) {
    const covered = kind === SCARF || kind === ELDER || kind === VEIL || kind === SHAWL || kind === GIRL;
    const woman = kind === VEIL || kind === SHAWL || kind === GIRL;
    if (covered) {
      const low = woman ? 0.3 : 0.23;
      g.fillStyle = deep(c.cloth, 0.16);
      g.beginPath();
      g.moveTo(-0.19, 0);
      g.bezierCurveTo(-0.2, -0.27, 0.2, -0.27, 0.19, 0);
      g.quadraticCurveTo(0.2, 0.15, 0.25, low);
      g.quadraticCurveTo(0, low + 0.08, -0.25, low);
      g.quadraticCurveTo(-0.2, 0.15, -0.19, 0);
      g.fill();
    } else {
      g.fillStyle = c.hair;
      g.beginPath();
      g.arc(0, -0.02, 0.182, 0, TAU);
      g.fill();
    }
    g.save();
    g.translate(turn * 0.028, 0.01);
    g.fillStyle = c.skin;
    g.beginPath();
    g.ellipse(0, 0, 0.132, 0.152, 0, 0, TAU);
    g.fill();
    if (kind === SCARF || kind === BEARD || kind === ELDER) {
      g.fillStyle = c.hair;
      g.beginPath();
      g.moveTo(-0.135, -0.01);
      g.quadraticCurveTo(-0.14, 0.17, 0, 0.215);
      g.quadraticCurveTo(0.14, 0.17, 0.135, -0.01);
      g.quadraticCurveTo(0.075, 0.055, 0, 0.045);
      g.quadraticCurveTo(-0.075, 0.055, -0.135, -0.01);
      g.fill();
    }
    if (fine) {
      const low = mood === HUNGRY ? 0.02 : 0, x = turn * 0.02;
      g.fillStyle = "#2a1712";
      g.strokeStyle = "#2a1712";
      g.lineWidth = 0.02;
      g.lineCap = "round";
      g.beginPath();
      if (mood === JOY) {
        g.arc(x - 0.052, -0.012, 0.022, Math.PI, TAU);
        g.moveTo(x + 0.074, -0.012);
        g.arc(x + 0.052, -0.012, 0.022, Math.PI, TAU);
        g.stroke();
      } else {
        g.arc(x - 0.052, -0.015 + low, 0.0175, 0, TAU);
        g.arc(x + 0.052, -0.015 + low, 0.0175, 0, TAU);
        g.fill();
      }
      const bearded = kind === SCARF || kind === BEARD || kind === ELDER;
      g.strokeStyle = bearded ? light(c.skin, 0.25) : deep(c.skin, 0.55);
      g.beginPath();
      if (mood === HUNGRY) { g.moveTo(x - 0.028, 0.082); g.lineTo(x + 0.028, 0.082); }
      else g.arc(x, 0.05, 0.045, Math.PI * 0.15, Math.PI * 0.85);
      g.stroke();
      if (mood !== HUNGRY && !bearded) {
        g.fillStyle = "#f0705a55";
        g.beginPath();
        g.arc(x - 0.085, 0.035, 0.028, 0, TAU);
        g.arc(x + 0.085, 0.035, 0.028, 0, TAU);
        g.fill();
      }
    }
    g.restore();
    // Cloth or hair across the brow.
    g.fillStyle = covered ? c.cloth : c.hair;
    g.beginPath();
    g.moveTo(-0.19, woman ? 0.06 : 0.02);
    g.bezierCurveTo(-0.21, -0.26, 0.21, -0.26, 0.19, woman ? 0.06 : 0.02);
    g.quadraticCurveTo(0.15, -0.085, turn * 0.05, -0.085);
    g.quadraticCurveTo(-0.15, -0.085, -0.19, woman ? 0.06 : 0.02);
    g.fill();
    if (kind === SCARF || kind === ELDER) {
      g.strokeStyle = c.wrap;
      g.lineWidth = 0.036;
      g.beginPath();
      g.moveTo(-0.165, -0.085);
      g.quadraticCurveTo(0, -0.125, 0.165, -0.085);
      g.stroke();
    }
  }

  function loaf(g, x, y, size) {
    g.fillStyle = "#b3691f";
    g.beginPath();
    g.ellipse(x, y + 0.1 * size, 0.98 * size, 0.62 * size, 0, 0, TAU);
    g.fill();
    g.fillStyle = "#f6bd52";
    g.beginPath();
    g.ellipse(x, y, 0.94 * size, 0.56 * size, 0, 0, TAU);
    g.fill();
    g.fillStyle = "#ffe09a";
    g.beginPath();
    g.ellipse(x - 0.22 * size, y - 0.17 * size, 0.42 * size, 0.17 * size, -0.2, 0, TAU);
    g.fill();
  }

  function fish(g, x, y, size, tilt = 0) {
    g.save();
    g.translate(x, y);
    g.rotate(tilt);
    g.scale(size, size);
    g.fillStyle = "#4d93aa";
    g.beginPath();
    g.moveTo(-1.1, 0.05);
    g.quadraticCurveTo(-0.3, -0.7, 0.6, -0.08);
    g.lineTo(1.15, -0.45);
    g.quadraticCurveTo(0.95, 0, 1.15, 0.45);
    g.lineTo(0.6, 0.1);
    g.quadraticCurveTo(-0.3, 0.7, -1.1, 0.05);
    g.fill();
    g.fillStyle = "#a5dbe6";
    g.beginPath();
    g.moveTo(-1.05, 0.08);
    g.quadraticCurveTo(-0.3, 0.62, 0.6, 0.08);
    g.quadraticCurveTo(-0.2, 0.2, -1.05, 0.08);
    g.fill();
    g.fillStyle = "#12301f";
    g.beginPath();
    g.arc(-0.72, -0.06, 0.09, 0, TAU);
    g.fill();
    g.restore();
  }

  function sleeve(g, colour, skin, x, y, ex, ey, hx, hy) {
    g.lineCap = "round";
    g.lineJoin = "round";
    g.strokeStyle = colour;
    g.lineWidth = 0.13;
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(ex, ey, hx, hy);
    g.stroke();
    g.fillStyle = skin;
    g.beginPath();
    g.arc(hx + (hx - ex) * 0.18, hy + (hy - ey) * 0.18, 0.05, 0, TAU);
    g.fill();
  }

  /** Someone sitting on the grass. */
  function seated(g, c, kind, turn, mood, fine, meal) {
    if (kind >= CHILD) g.scale(0.76, 0.76);
    const slump = mood === HUNGRY ? 0.035 : 0;
    g.fillStyle = deep(c.robe, 0.24);
    g.beginPath();
    g.moveTo(-0.43, 0);
    g.bezierCurveTo(-0.55, -0.13, -0.4, -0.31, -0.18, -0.3);
    g.lineTo(0.18, -0.3);
    g.bezierCurveTo(0.4, -0.31, 0.55, -0.13, 0.43, 0);
    g.quadraticCurveTo(0, 0.06, -0.43, 0);
    g.fill();
    g.fillStyle = c.robe;
    g.beginPath();
    g.moveTo(-0.09, -0.68 + slump);
    g.quadraticCurveTo(-0.27, -0.64 + slump, -0.29, -0.44);
    g.quadraticCurveTo(-0.31, -0.24, -0.27, -0.13);
    g.quadraticCurveTo(0, -0.06, 0.27, -0.13);
    g.quadraticCurveTo(0.31, -0.24, 0.29, -0.44);
    g.quadraticCurveTo(0.27, -0.64 + slump, 0.09, -0.68 + slump);
    g.fill();
    // A mantle over one shoulder, or a shawl round both.
    g.fillStyle = c.wrap;
    g.beginPath();
    if (kind === SHAWL || kind === ELDER) {
      g.moveTo(-0.1, -0.68 + slump);
      g.quadraticCurveTo(-0.32, -0.62 + slump, -0.31, -0.3);
      g.quadraticCurveTo(-0.14, -0.4, 0, -0.52);
      g.quadraticCurveTo(0.14, -0.4, 0.31, -0.3);
      g.quadraticCurveTo(0.32, -0.62 + slump, 0.1, -0.68 + slump);
    } else if (kind < CHILD && kind !== YOUTH) {
      const side = turn < 0 ? -1 : 1;
      g.moveTo(side * 0.05, -0.68 + slump);
      g.quadraticCurveTo(side * 0.29, -0.64 + slump, side * 0.3, -0.4);
      g.lineTo(side * 0.29, -0.16);
      g.quadraticCurveTo(side * 0.05, -0.2, side * -0.12, -0.12);
      g.quadraticCurveTo(side * 0.13, -0.4, side * 0.05, -0.68 + slump);
    } else {
      g.rect(-0.27, -0.27, 0.54, 0.05);
    }
    g.fill();
    const arm = deep(c.robe, 0.12);
    if (mood === JOY) {
      sleeve(g, arm, c.skin, -0.21, -0.56, -0.42, -0.66, -0.35, -0.98);
      sleeve(g, arm, c.skin, 0.21, -0.56, 0.42, -0.66, 0.35, -0.98);
      if (meal) loaf(g, 0.36, -1.08, 0.1);
    } else if (mood === EATING) {
      sleeve(g, arm, c.skin, -0.22, -0.54, -0.36, -0.3, -0.08, -0.27);
    } else {
      const y = mood === HUNGRY ? -0.21 : -0.33;
      sleeve(g, arm, c.skin, -0.22, -0.54, -0.37, -0.28, -0.1, y);
      sleeve(g, arm, c.skin, 0.22, -0.54, 0.37, -0.28, 0.1, y);
      if (mood === FED) {
        if (meal === 2) fish(g, 0, -0.39, 0.17); else loaf(g, 0, -0.38, 0.145);
      }
    }
    g.save();
    g.translate(turn * 0.02, -0.83 + slump);
    if (kind >= CHILD) g.scale(1.2, 1.2);
    head(g, c, kind, turn, mood, fine);
    g.restore();
    if (mood === EATING) {
      sleeve(g, arm, c.skin, 0.22, -0.54, 0.42, -0.42, 0.13, -0.66);
      loaf(g, 0.07 + turn * 0.02, -0.735, 0.085);
    }
  }

  /** The same person when they are only a few pixels tall: just the shapes that still read. */
  function speck(g, c, kind, mood) {
    if (kind >= CHILD) g.scale(0.78, 0.78);
    g.fillStyle = c.robe;
    g.beginPath();
    g.moveTo(-0.42, 0.02);
    g.quadraticCurveTo(-0.44, -0.62, 0, -0.68);
    g.quadraticCurveTo(0.44, -0.62, 0.42, 0.02);
    g.fill();
    g.fillStyle = c.wrap;
    g.fillRect(-0.34, -0.2, 0.68, 0.22);
    if (mood === JOY) {
      g.strokeStyle = c.robe;
      g.lineWidth = 0.17;
      g.beginPath();
      g.moveTo(-0.38, -1.02);
      g.lineTo(-0.22, -0.5);
      g.moveTo(0.38, -1.02);
      g.lineTo(0.22, -0.5);
      g.stroke();
    }
    g.fillStyle = kind === BEARD || kind === YOUTH || kind === CHILD ? c.hair : c.cloth;
    g.beginPath();
    g.arc(0, -0.83, 0.235, 0, TAU);
    g.fill();
    g.fillStyle = c.skin;
    g.beginPath();
    g.arc(0, -0.78, 0.165, 0, TAU);
    g.fill();
    if (mood !== HUNGRY) {
      g.fillStyle = "#ffd261";
      g.beginPath();
      g.ellipse(0, -0.36, 0.19, 0.13, 0, 0, TAU);
      g.fill();
    }
  }

  /** Someone on their feet. `step` is how far through a stride they are; null stands still. */
  function upright(g, c, kind, turn, step, mood, fine, basket) {
    const child = kind >= CHILD;
    if (child) g.scale(0.7, 0.7);
    const swing = step === null ? 0 : Math.sin(step), rise = step === null ? 0 : Math.abs(Math.cos(step)) * 0.014;
    g.strokeStyle = c.skin;
    g.lineWidth = 0.1;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(-0.09 + swing * 0.05, -0.2);
    g.lineTo(-0.1 + swing * 0.13, -0.03 - Math.max(0, swing) * 0.05);
    g.moveTo(0.09 - swing * 0.05, -0.2);
    g.lineTo(0.1 - swing * 0.13, -0.03 - Math.max(0, -swing) * 0.05);
    g.stroke();
    g.save();
    g.translate(0, -rise);
    g.fillStyle = c.robe;
    g.beginPath();
    g.moveTo(-0.08, -1.22);
    g.quadraticCurveTo(-0.25, -1.18, -0.25, -0.95);
    g.quadraticCurveTo(-0.24, -0.5, -0.29 + swing * 0.04, -0.12);
    g.quadraticCurveTo(0, -0.03, 0.29 + swing * 0.04, -0.12);
    g.quadraticCurveTo(0.24, -0.5, 0.25, -0.95);
    g.quadraticCurveTo(0.25, -1.18, 0.08, -1.22);
    g.fill();
    g.fillStyle = deep(c.robe, 0.16);
    g.beginPath();
    g.moveTo(0.02, -0.7);
    g.quadraticCurveTo(0.08, -0.4, 0.06 + swing * 0.05, -0.08);
    g.lineTo(0.29 + swing * 0.04, -0.12);
    g.quadraticCurveTo(0.24, -0.5, 0.25, -0.95);
    g.fill();
    g.fillStyle = c.wrap;
    g.beginPath();
    const side = turn < 0 ? -1 : 1;
    g.moveTo(side * 0.02, -1.22);
    g.quadraticCurveTo(side * 0.26, -1.19, side * 0.265, -0.95);
    g.quadraticCurveTo(side * 0.26, -0.7, side * 0.27, -0.42);
    g.quadraticCurveTo(side * 0.1, -0.5, side * -0.21, -0.6);
    g.quadraticCurveTo(side * 0.12, -0.88, side * 0.02, -1.22);
    g.fill();
    if (basket) {
      if (mood === JOY) {
        sleeve(g, deep(c.robe, 0.1), c.skin, -0.2, -1.1, -0.42, -1.2, -0.36, -1.5);
        sleeve(g, deep(c.robe, 0.1), c.skin, 0.2, -1.1, 0.42, -1.2, 0.36, -1.5);
      } else {
        sleeve(g, deep(c.robe, 0.1), c.skin, -0.2, -1.08, -0.42, -0.8, -0.24, -0.72);
        sleeve(g, deep(c.robe, 0.1), c.skin, 0.2, -1.08, 0.42, -0.8, 0.24, -0.72);
        g.save();
        g.translate(0, -0.58 + rise); // held steady while the rest of him walks
        g.scale(0.56, 0.56);
        weave(g, basket, 1, fine);
        g.restore();
      }
    } else {
      sleeve(g, deep(c.robe, 0.1), c.skin, -0.2, -1.08, -0.34, -0.85, -0.25 - swing * 0.1, -0.66);
      sleeve(g, deep(c.robe, 0.1), c.skin, 0.2, -1.08, 0.34, -0.85, 0.25 - swing * 0.1, -0.66);
    }
    g.translate(turn * 0.03, -1.37);
    if (child) g.scale(1.2, 1.2);
    head(g, c, kind, turn, mood, fine);
    g.restore();
  }

  // ---------------------------------------------------------------- Baskets

  // Twelve different baskets: [mouth width, base width, height, straw, band, weave, handles]
  const BASKETS = [
    [1, 0.7, 0.62, "#d9a45a", "#8a4f1f", 0, 1], [0.86, 0.72, 0.76, "#c98d45", "#f0cd84", 1, 0], [1.04, 0.6, 0.56, "#e4b96c", "#a8481f", 2, 2],
    [0.92, 0.82, 0.68, "#b97a3a", "#e8bd6d", 0, 2], [0.98, 0.64, 0.7, "#edc987", "#3f7f94", 1, 1], [0.84, 0.62, 0.8, "#cf9750", "#7c4522", 2, 0],
    [1.06, 0.76, 0.54, "#d6a052", "#6b8a3a", 1, 2], [0.9, 0.7, 0.74, "#e0b066", "#9c4a3b", 0, 1], [1, 0.62, 0.66, "#c0853f", "#f3d596", 2, 1],
    [0.88, 0.78, 0.72, "#e8c07a", "#8a4f1f", 1, 2], [1.02, 0.68, 0.58, "#cc9048", "#fff0c4", 0, 0], [0.94, 0.66, 0.78, "#dca95e", "#5a6f9c", 2, 2],
  ];

  /** One basket standing on 0,0, about one unit wide. `full` runs from 0, empty, to 1, heaped. */
  function weave(g, design, full, fine) {
    const [top, base, tall, straw, band, pattern, handles] = design;
    const a = top / 2, b = base / 2, rim = a * 0.27, dark = deep(straw, 0.38);
    const wall = () => {
      g.beginPath();
      g.moveTo(-a, -tall);
      g.bezierCurveTo(-a * 1.04, -tall * 0.5, -b * 1.12, -tall * 0.12, -b, -0.03);
      g.quadraticCurveTo(0, 0.08, b, -0.03);
      g.bezierCurveTo(b * 1.12, -tall * 0.12, a * 1.04, -tall * 0.5, a, -tall);
      g.quadraticCurveTo(0, -tall + rim * 2, -a, -tall);
    };
    if (handles === 1) {
      g.strokeStyle = dark;
      g.lineWidth = 0.07;
      g.beginPath();
      g.ellipse(0, -tall, a * 0.92, tall * 0.62, 0, Math.PI, TAU);
      g.stroke();
      g.strokeStyle = straw;
      g.lineWidth = 0.035;
      g.stroke();
    }
    g.fillStyle = "#4b2a16";
    g.beginPath();
    g.ellipse(0, -tall, a, rim, 0, 0, TAU);
    g.fill();
    if (full > 0) {
      g.save();
      g.beginPath();
      g.rect(-1, -2, 2, 2 - tall);
      g.ellipse(0, -tall, a * 0.97, rim * 0.95, 0, 0, Math.PI);
      g.clip();
      g.translate(0, (1 - full) * 0.42);
      fish(g, -a * 0.5, -tall - 0.17, 0.2, 1.05);
      loaf(g, a * 0.42, -tall - 0.13, 0.2);
      loaf(g, -0.04, -tall - 0.22, 0.21);
      if (pattern === 1) fish(g, a * 0.56, -tall - 0.16, 0.18, 2.1);
      loaf(g, -a * 0.5, -tall - 0.03, 0.2);
      loaf(g, a * 0.12, -tall - 0.05, 0.22);
      loaf(g, a * 0.68, -tall - 0.01, 0.15);
      g.restore();
    }
    g.fillStyle = straw;
    wall();
    g.fill();
    if (fine) {
      g.save();
      wall();
      g.clip();
      g.strokeStyle = dark;
      g.lineWidth = 0.022;
      const rows = 6;
      for (let r = 1; r <= rows; r++) {
        const y = -tall + rim + (r / rows) * (tall - rim * 0.4);
        g.beginPath();
        for (let i = -7; i <= 7; i++) {
          const x = (i + (r % 2) * 0.5) * 0.085, lift = (1 - (x / a) ** 2) * rim * 0.8;
          if (pattern === 0) { g.moveTo(x - 0.03, y - 0.09 + lift); g.lineTo(x - 0.03, y + lift); }
          else if (pattern === 1) { g.moveTo(x - 0.05, y - 0.03 + lift); g.quadraticCurveTo(x, y - 0.08 + lift, x + 0.05, y - 0.03 + lift); }
          else { g.moveTo(x - 0.05, y + lift); g.lineTo(x + 0.03, y - 0.09 + lift); }
        }
        g.stroke();
      }
      g.strokeStyle = band;
      g.lineWidth = 0.085;
      g.beginPath();
      g.moveTo(-a * 1.1, -tall * 0.56);
      g.quadraticCurveTo(0, -tall * 0.56 + rim * 1.9, a * 1.1, -tall * 0.56);
      g.stroke();
      const shade = g.createLinearGradient(-a, 0, a, 0);
      shade.addColorStop(0, "#fff2c040");
      shade.addColorStop(0.45, "#fff2c000");
      shade.addColorStop(1, "#4a203055");
      g.fillStyle = shade;
      g.fillRect(-1, -2, 2, 3);
      g.restore();
    }
    g.lineCap = "round";
    g.strokeStyle = dark;
    g.lineWidth = 0.085;
    g.beginPath();
    g.ellipse(0, -tall, a, rim, 0, 0, Math.PI);
    g.stroke();
    g.strokeStyle = light(straw, 0.3);
    g.lineWidth = 0.05;
    g.stroke();
    if (handles === 2) {
      g.strokeStyle = dark;
      g.lineWidth = 0.05;
      for (const s of [-1, 1]) {
        g.beginPath();
        g.ellipse(s * a, -tall * 0.78, 0.09, 0.13, 0, 0, TAU);
        g.stroke();
      }
    }
  }

  // ---------------------------------------------------------------- The scene

  /** @param {HTMLCanvasElement} canvas @param {{ stage?: boolean, hour?: "manual" | number }} [options] */
  function createCrowd(canvas, options = {}) {
    const ctx = canvas.getContext("2d", { alpha: false });
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    const surface = (w, h) => Object.assign(document.createElement("canvas"), { width: Math.max(1, Math.ceil(w)), height: Math.max(1, Math.ceil(h)) });

    let W = 0, H = 0, cssW = 0, cssH = 0; // W and H are real pixels
    let folk = [], sides = [[], []], arrivals = [], live = [], spots = [];
    let look = null, tiles = [], dirty = new Set();
    let ground, dusk, backdrop, people, near; // kept paintings
    let twelve = [], glints = [], clouds = [], boats = [], birds = [], walkers = [], flights = [], glows = [];
    const born = performance.now();
    let gone = false, raf = 0, last = 0, before = 0, seen = true, began = false, waiting = 0, pulse = 16, mended = 0, sent = 0;

    const fed = [0, 0];
    let climb = null, landing = 0;
    let gathered = CROWD, called = CROWD, pace = 0, owed = 0;
    const manual = options.hour === "manual" || typeof options.hour === "number";
    let hour = typeof options.hour === "number" ? clamp(options.hour, 0, 1) : 0, hourGoal = hour, painted = -1;
    let full = -1; // no baskets on the grass until baskets() is first called
    const heaps = new Array(12).fill(0);
    let joy = -1, waved = 0;

    const still = () => calm.matches || document.hidden || !seen;
    const total = () => fed[0] + fed[1];
    const smallest = () => folk[0]?.s ?? 10;

    // ------------------------------------------------------------ Where everything stands

    function measure() {
      const wide = W / H;
      const stage = Boolean(options.stage);
      const top = stage ? 0.513 : wide > 1.15 ? 0.43 : 0.405, fall = stage ? 0.05 : 0.06;
      look = {
        horizon: H * (stage ? 0.408 : 0.3), top, rise: stage ? 0.022 : 0.05,
        front: H * (stage ? 0.915 : 0.925), ratio: stage ? 6.6 : 5.4,
      };
      look.crest = (x) => H * (top - look.rise * Math.sin((x / W) * 2.9 + 0.3) + look.rise * 0.16 * Math.sin((x / W) * 11 + 1) + fall * smooth(0.42, 1.05, x / W));
      const unit = H / 100, wave = (x, seed) => 0.5 + 0.32 * Math.sin((x / W) * 5.2 + seed) + 0.14 * Math.sin((x / W) * 12.7 + seed * 2.3) + 0.05 * Math.sin((x / W) * 31 + seed);
      look.farRidge = (x) => look.horizon - unit * (1.2 + (stage ? 6.5 : 7) * wave(x, 0.6));
      look.nearRidge = (x) => look.horizon - unit * (stage ? 4.2 : 5) * wave(x, 3.9);
      look.at = (x, v) => { const c = look.crest(x); return c + v * (look.front - c); };
    }

    /** Seats people in groups on the grass, as Mark 6:39-40 tells it, with a path up the middle. */
    function seat(a) {
      const random = seeded(5000), b = a * look.ratio, across = 0.585, deepStep = 0.325;
      const span = look.front - H * look.top, rows = [];
      for (let v = 0; v <= 1;) {
        const s = a + (b - a) * v;
        rows.push({ v, s });
        v += (deepStep * s) / span;
      }
      const stretch = 1 / rows[rows.length - 1].v, out = [[], []], gaps = [];
      for (const r of rows) r.v *= stretch;
      const deepRows = 8;
      for (let first = rows.length; first > 0; first -= deepRows) {
        const from = Math.max(0, first - deepRows), band = Math.round((rows.length - first) / deepRows);
        const mid = rows[Math.floor((from + first - 1) / 2)];
        for (const side of [0, 1]) {
          // Groups of roughly fifty, their edges wandering a little.
          const group = across * mid.s * 15, starts = [-(band % 2 ? 0.5 : 0) * group];
          while (starts[starts.length - 1] < W / 2 + group) starts.push(starts[starts.length - 1] + group * (0.84 + random() * 0.32));
          const turn = starts.map(() => random() * TAU);
          for (let i = from; i < first; i++) {
            const { v, s } = rows[i], step = across * s, clearing = opening(v, s);
            const fy = first - from < 3 ? 0 : ((i - from + 0.5) / (first - from)) * 2 - 1;
            for (let x = clearing + step * (0.35 + (i % 2) * 0.5); x < W / 2 - s * 0.32; x += step) {
              const u = x + (random() - 0.5) * step * 0.36;
              let k = 0;
              while (starts[k + 1] < u) k++;
              const fx = ((u - starts[k]) / (starts[k + 1] - starts[k])) * 2 - 1;
              const reach = 1 + 0.13 * Math.sin(3 * Math.atan2(fy, fx) + turn[k]);
              const px = W / 2 + (side ? u : -u), py = v + (random() - 0.5) * 0.24 * ((deepStep * s) / span);
              const spot = { x: clamp(px, s * 0.3, W - s * 0.3), v: clamp(py, 0, 1), s, side, group: band * 1000 + k * 2 + side };
              if ((Math.abs(fx) * 1.17) ** 2.7 + Math.abs(fy * 1.03) ** 2.7 < reach) out[side].push(spot); else gaps.push(spot);
            }
          }
        }
      }
      return { out, gaps, b };
    }

    /** Half the width of the open ground in the middle: a path that widens where the food is shared out. */
    const opening = (v, s) => s * 0.7 + Math.min(4.6 * s, W * 0.2) * smooth(0.68, 1, v);

    /** How many of ten marks on someone's head and shoulders are not hidden by those in front. */
    const MARKS = [[0, -0.98], [-0.13, -0.9], [0.13, -0.9], [0, -0.83], [-0.16, -0.76], [0.16, -0.76], [0, -0.68], [-0.24, -0.5], [0.24, -0.5], [0, -0.42]];
    function inView(list, i) {
      const p = list[i], z = p.kind >= CHILD ? p.s * 0.76 : p.s, near = [];
      for (let j = i + 1; j < list.length && list[j].y - p.y < p.s * 1.15; j++) if (Math.abs(list[j].x - p.x) < p.s * 0.75) near.push(list[j]);
      let n = 0;
      for (const [mx, my] of MARKS) {
        const x = p.x + mx * z, y = p.y + my * z;
        if (!near.some((q) => {
          const k = q.kind >= CHILD ? q.s * 0.76 : q.s, dx = (x - q.x) / k, dy = (y - q.y) / k;
          return dx * dx + (dy + 0.84) ** 2 < 0.044 || (dx / 0.33) ** 2 + ((dy + 0.32) / 0.42) ** 2 < 1;
        })) n++;
      }
      return n;
    }

    function settle() {
      // The biggest people that still leave room for 2,500 on each side.
      let small = 0.6, big = 40;
      const enough = (a) => seat(a).out.every((s) => s.length >= SIDE * 1.05);
      for (let i = 0; i < 18; i++) { const mid = (small + big) / 2; if (enough(mid)) small = mid; else big = mid; }
      while (!enough(small)) small *= 0.985;
      const { out, gaps } = seat(small), random = seeded(77);
      spots = gaps;
      folk = [];
      for (const list of out) {
        for (const p of list) {
          const r = random();
          p.y = look.at(p.x, p.v);
          p.kind = r < 0.24 ? SCARF : r < 0.42 ? VEIL : r < 0.6 ? BEARD : r < 0.67 ? ELDER : r < 0.78 ? SHAWL : r < 0.86 ? YOUTH : r < 0.94 ? CHILD : GIRL;
        }
        list.sort((p, q) => p.y - q.y);
        // A few extra sit down; whoever cannot be seen behind the others is left out, so all 5,000 show.
        list.forEach((p, i) => {
          p.seen = inView(list, i);
          if (p.seen < 4 && p.kind >= CHILD) { p.kind = p.kind === GIRL ? VEIL : BEARD; p.seen = inView(list, i); }
        });
        while (list.length > SIDE) {
          let least = 0;
          for (let i = 1; i < list.length; i++) if (list[i].seen < list[least].seen) least = i;
          const [gone] = list.splice(least, 1);
          for (let i = least - 1; i >= 0 && gone.y - list[i].y < gone.s * 1.2; i--) if (Math.abs(list[i].x - gone.x) < gone.s) list[i].seen = inView(list, i);
        }
        folk.push(...list);
      }
      const far = (p) => Math.hypot(((p.x - W / 2) / W) * 1.35, 1 - p.v);
      const groups = new Map();
      for (const p of folk) {
        const g = groups.get(p.group) ?? { sum: 0, n: 0, luck: random(), family: FAMILIES[Math.floor(random() * FAMILIES.length)] };
        g.sum += far(p); g.n++;
        groups.set(p.group, g);
      }
      for (const p of folk) {
        const g = groups.get(p.group), mean = g.sum / g.n;
        p.far = far(p);
        p.turnToEat = mean + (p.far - mean) * 0.5 + random() * 0.03;
        p.turnToCome = g.luck * 0.8 + random() * 0.35;
        p.r = random();
        p.dye = random() < 0.84 ? g.family[Math.floor(random() ** 1.5 * 5)] : Math.floor(random() * DYES.length);
        p.turn = Math.floor(random() * 3) - 1;
        p.here = false; p.fed = false; p.walking = false; p.shown = -1;
      }
      folk.sort((p, q) => p.y - q.y);
      folk.forEach((p, i) => { p.i = i; });
      look.high = Math.floor(Math.min(...folk.map((p) => p.y - p.s * 1.7)));
      sides = [0, 1].map((side) => folk.filter((p) => p.side === side).sort((p, q) => p.turnToEat - q.turnToEat));
      arrivals = [...folk].sort((p, q) => p.turnToCome - q.turnToCome);
      arrivals.forEach((p, i) => { p.here = i < called; });
      sides.forEach((list, side) => list.forEach((p, i) => { p.fed = i < fed[side]; }));
      // The nearest people are drawn afresh each frame, so they can move.
      live = folk.slice(-Math.min(190, Math.round((W / (0.62 * folk[CROWD - 1].s)) * 3)));
      for (const p of folk) p.live = false;
      for (const p of live) p.live = true;
    }

    // ------------------------------------------------------------ Painting each person once

    function printer() {
      const size = 1024;
      let page = null, x = 0, y = 0, tall = 0;
      return (w, h, ox, oy, draw) => {
        w = Math.ceil(w) + 2; h = Math.ceil(h) + 2;
        if (!page || x + w > size) { x = 0; y += tall; tall = 0; }
        if (!page || y + h > size) { page = surface(size, size); x = y = tall = 0; }
        const g = page.getContext("2d");
        g.save();
        g.beginPath();
        g.rect(x, y, w, h);
        g.clip();
        g.translate(x + ox + 1, y + oy + 1);
        draw(g);
        g.restore();
        const print = { page, x, y, w, h, ox: Math.round(ox + 1), oy: Math.round(oy + 1) };
        x += w; tall = Math.max(tall, h);
        return print;
      };
    }

    let print, printJoy, prints, unready = [];
    const stamp = (g, p, x, y) => g.drawImage(p.page, p.x, p.y, p.w, p.h, x - p.ox, y - p.oy, p.w, p.h);

    /** The painting of this person in this mood, made the first time it is needed. */
    function portrait(p, mood) {
      const s = p.size, plain = s < 15;
      const dye = p.dye, kind = plain ? [SCARF, VEIL, BEARD, SCARF, VEIL, BEARD, CHILD, CHILD][p.kind] : p.kind;
      const turn = plain ? 0 : p.turn, pose = plain && mood === EATING ? FED : mood;
      const meal = mood === HUNGRY || plain ? 1 : p.dye % 4 === 3 ? 2 : 1;
      const key = `${s}|${dye}|${kind}|${turn}|${pose}`;
      let art = prints.get(key);
      if (!art) {
        const c = clothes(...DYES[dye], SKINS[(dye + kind) % SKINS.length], kind === ELDER ? "#f1eadb" : HAIR[(dye + kind * 3) % HAIR.length], mood === HUNGRY);
        art = (pose === JOY ? printJoy : print)(s * 1.24, s * (pose === JOY ? 1.4 : 1.22), s * 0.62, s * (pose === JOY ? 1.3 : 1.12), (g) => {
          g.scale(s, s);
          if (plain) speck(g, c, kind, pose); else seated(g, c, kind, turn, pose, s >= 24, meal);
        });
        if (s >= 24) sunlit(art, mood === HUNGRY);
        prints.set(key, art);
      }
      return art;
    }

    /** Light from over the lake, shade on the near side. */
    function sunlit(art, dim) {
      const g = art.page.getContext("2d");
      g.save();
      g.globalCompositeOperation = "source-atop";
      const wash = g.createLinearGradient(art.x, art.y + art.h, art.x + art.w * 0.7, art.y);
      wash.addColorStop(0, dim ? "#10243055" : "#7a2f3a44");
      wash.addColorStop(0.5, "#00000000");
      wash.addColorStop(1, dim ? "#a9c4d022" : "#fff6c855");
      g.fillStyle = wash;
      g.fillRect(art.x, art.y, art.w, art.h);
      g.restore();
    }

    /** The patch of grass under someone: cool shade, or warm light once they have eaten. */
    function patch(s, warm) {
      const key = `${s}|${warm}`;
      let art = prints.get(key);
      if (!art) {
        const rx = s * 0.9, ry = s * 0.4;
        art = print(rx * 2, ry * 2, rx, ry, (g) => {
          g.scale(rx, ry);
          const glow = g.createRadialGradient(0, 0, 0, 0, 0, 1);
          glow.addColorStop(0, warm ? "#fff08a80" : "#123a5c8c");
          glow.addColorStop(0.55, warm ? "#ffe06a4d" : "#123a5c55");
          glow.addColorStop(1, warm ? "#ffe06a00" : "#123a5c00");
          g.fillStyle = glow;
          g.fillRect(-1, -1, 2, 2);
        });
        prints.set(key, art);
      }
      return art;
    }

    function dress() {
      print = printer();
      printJoy = printer();
      prints = new Map();
      unready = [...folk];
      for (const p of folk) {
        // Sizes go up in small steps so people can share paintings.
        p.size = Math.max(3, Math.round(1.12 ** Math.round(Math.log(p.s) / Math.log(1.12)) * 2) / 2);
        p.px = Math.round(p.x); p.py = Math.round(p.y);
        p.art = [portrait(p, HUNGRY), portrait(p, FED), p.live || p.r < 0.22 ? portrait(p, EATING) : null, null];
        p.shade = patch(p.size, false); p.warm = patch(p.size, true);
      }
    }
    /** Raised arms are painted ahead of time, a few in each quiet frame, so celebrating never stutters. */
    function prepare() {
      const began = performance.now();
      while (unready.length && performance.now() - began < 3) { const p = unready.pop(); p.art[JOY] ??= portrait(p, JOY); }
    }
    const art = (p, mood) => (p.art[mood] ??= portrait(p, mood));

    // ------------------------------------------------------------ The crowd painting: a few long strips, mended in small squares

    function lay() {
      people = [];
      tiles = [];
      dirty = new Set();
      const back = folk.filter((p) => !p.live), lowest = back[back.length - 1];
      const end = lowest.py + lowest.size * 0.3;
      for (let y = look.high; y < end;) {
        const s = Math.max(4, smallest() + ((y - look.high) / (look.front - look.high)) * (folk[CROWD - 1].s - smallest()));
        const h = Math.ceil(s * 2.6), n = Math.max(1, Math.round(W / (s * 3)));
        let strip = people[people.length - 1];
        if (!strip || strip.h > (H - look.high) / 9) people.push(strip = { y, h: 0, g: null });
        strip.h += h;
        for (let i = 0; i < n; i++) {
          const x = Math.round((i * W) / n);
          tiles.push({ x, y, w: Math.round(((i + 1) * W) / n) - x, h, strip, list: [] });
        }
        y += h;
      }
      for (const strip of people) strip.g = surface(W, strip.h).getContext("2d");
      const rows = new Map();
      tiles.forEach((t, i) => { const r = rows.get(t.y) ?? { from: i, n: 0, y: t.y, h: t.h }; r.n++; rows.set(t.y, r); });
      const bands = [...rows.values()];
      for (const p of back) {
        p.tiles = [];
        const s = p.size, l = p.px - s * 0.92, r = p.px + s * 0.92, t = p.py - s * 1.34, b = p.py + s * 0.42;
        for (const row of bands) {
          if (row.y >= b || row.y + row.h <= t) continue;
          const i0 = clamp(Math.floor((l / W) * row.n), 0, row.n - 1), i1 = clamp(Math.floor((r / W) * row.n), 0, row.n - 1);
          for (let i = i0; i <= i1; i++) { tiles[row.from + i].list.push(p); p.tiles.push(row.from + i); }
        }
      }
      for (const p of folk) p.shown = -1;
    }

    const cheering = (p, now) => {
      if (joy < 0) return false;
      const t = (now - joy) / 1000 - p.far * 1.5;
      return t > 0 && t < 5.2 && t % 1.75 < 0.85;
    };

    function mood(p, now) {
      if (!p.fed) return p.here ? HUNGRY : -1;
      if (joy >= 0 && cheering(p, now)) return JOY;
      return p.r < 0.22 ? EATING : FED;
    }

    function check(p, now) {
      if (p.live) return;
      const m = mood(p, now);
      if (m === p.shown) return;
      p.shown = m;
      for (const t of p.tiles) dirty.add(t);
    }

    function mend(budget) {
      if (!dirty.size) return;
      for (const i of dirty) {
        const t = tiles[i], { g, y } = t.strip;
        dirty.delete(i);
        g.save();
        g.beginPath();
        g.rect(t.x, t.y - y, t.w, t.h);
        g.clip();
        g.clearRect(t.x, t.y - y, t.w, t.h);
        for (const p of t.list) if (p.shown >= 0) stamp(g, p.shown ? p.warm : p.shade, p.px, p.py - y);
        for (const p of t.list) if (p.shown >= 0) stamp(g, art(p, p.shown), p.px, p.py - y);
        g.restore();
        budget -= t.list.length * 2;
        if (budget < 0) break;
      }
    }

    // ------------------------------------------------------------ Land, lake and sky

    function paintLand(c, evening) {
      const s = surface(W, H), g = s.getContext("2d"), random = seeded(31), stage = options.stage;
      const { horizon, crest, front } = look, unit = H / 100;
      const ridge = (line, colour, fade) => {
        const paint = g.createLinearGradient(0, horizon - unit * 7, 0, horizon);
        paint.addColorStop(0, colour);
        paint.addColorStop(1, fade);
        g.fillStyle = paint;
        g.beginPath();
        g.moveTo(0, horizon + 1);
        for (let x = 0; x <= W + 8; x += 8) g.lineTo(x, line(x));
        g.lineTo(W, horizon + 1);
        g.fill();
      };
      const haze = light(c.farHill, 0.45);
      // Mount Hermon, a long way north, with snow on it.
      const peak = horizon - unit * (stage ? 11 : 12), hx = W * 0.3, hw = Math.min(W * 0.3, H * 0.62);
      const mount = g.createLinearGradient(0, peak, 0, horizon - unit * 3);
      mount.addColorStop(0, light(c.farHill, 0.8));
      mount.addColorStop(0.35, light(c.farHill, 0.5));
      mount.addColorStop(1, clear(light(c.farHill, 0.6), 0));
      g.fillStyle = mount;
      g.beginPath();
      g.moveTo(hx - hw, horizon);
      g.bezierCurveTo(hx - hw * 0.55, horizon - unit * 4, hx - hw * 0.3, peak + unit * 0.6, hx - hw * 0.06, peak);
      g.bezierCurveTo(hx + hw * 0.12, peak - unit * 0.2, hx + hw * 0.16, peak + unit * 1.6, hx + hw * 0.34, peak + unit * 3);
      g.bezierCurveTo(hx + hw * 0.55, horizon - unit * 5, hx + hw * 0.8, horizon - unit * 2.4, hx + hw * 1.1, horizon);
      g.fill();
      ridge(look.farRidge, c.farHill, haze);
      ridge(look.nearRidge, c.hill, mix(c.hill, haze, 0.55));
      // Two small towns across the water.
      for (const [at, n] of [[0.2, 11], [0.87, 8]]) {
        for (let i = 0; i < n; i++) {
          const w = unit * (0.55 + random() * 0.6), h = unit * (0.45 + random() * 0.55);
          const x = W * at + (i - n / 2) * unit * 0.95 + random() * unit * 0.4, y = horizon - unit * (0.1 + random() * 0.55);
          g.fillStyle = mix(c.town, c.hill, 0.12 + random() * 0.25);
          g.fillRect(x, y - h, w, h);
          g.fillStyle = evening ? "#ffb84d" : mix(c.hill, "#35504e", 0.35);
          g.fillRect(x + w * 0.38, y - h * 0.55, Math.max(1, w * 0.22), Math.max(1, h * 0.3));
        }
      }
      const lake = g.createLinearGradient(0, horizon, 0, H * (look.top + 0.02));
      lake.addColorStop(0, c.lake[0]);
      lake.addColorStop(1, c.lake[1]);
      g.fillStyle = lake;
      g.fillRect(0, horizon, W, H * 0.25);
      if (evening) {
        g.save();
        g.translate(W * 0.72, horizon);
        g.scale(1, 0.32);
        const sheen = g.createRadialGradient(0, 0, 0, 0, 0, W * 0.42);
        sheen.addColorStop(0, "#fff1d0f2");
        sheen.addColorStop(0.25, "#ffdca0b0");
        sheen.addColorStop(1, "#ffd29000");
        g.fillStyle = sheen;
        g.fillRect(-W, 0, W * 2, H);
        g.restore();
      }
      // Long quiet bands on the water.
      for (let i = 0; i < 16; i++) {
        const t = (i + random()) / 16, y = horizon + t * (H * look.top - horizon), w = W * (0.08 + random() * 0.24);
        g.fillStyle = clear(random() < 0.6 ? c.lake[0] : c.lake[1], 0.3);
        g.beginPath();
        g.ellipse(random() * W, y, w, unit * (0.1 + t * 0.28), 0, 0, TAU);
        g.fill();
      }
      const slope = (v) => { g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W + 8; x += 8) g.lineTo(x, look.at(Math.min(x, W), v)); g.lineTo(W, H); };
      // A strip of beach, then the hill.
      g.fillStyle = c.shore;
      g.beginPath();
      g.moveTo(0, H);
      for (let x = 0; x <= W + 8; x += 8) g.lineTo(x, crest(x) - unit * (0.5 + 0.35 * Math.sin((x / W) * 7)));
      g.lineTo(W, H);
      g.fill();
      const grass = g.createLinearGradient(0, look.high, 0, H);
      grass.addColorStop(0, c.grass[0]);
      grass.addColorStop(0.38, c.grass[1]);
      grass.addColorStop(1, c.grass[2]);
      g.fillStyle = grass;
      slope(0);
      g.fill();
      // Soft folds in the ground, sunlit on their tops.
      for (const [v, tilt, lit] of [[0.1, 1, 1], [0.24, -1, 0], [0.42, 1, 1], [0.6, -1, 0], [0.8, 1, 1]]) {
        g.fillStyle = clear(lit ? c.ridge : c.shade, lit ? 0.17 : 0.12);
        g.beginPath();
        g.moveTo(0, H);
        for (let x = 0; x <= W + 8; x += 8) {
          const t = x / W;
          g.lineTo(x, look.at(Math.min(x, W), v + tilt * 0.09 * Math.sin(t * 3.1 + v * 9) + 0.02 * Math.sin(t * 9 + v * 20)));
        }
        for (let x = W; x >= -8; x -= 8) {
          const t = x / W;
          g.lineTo(x, look.at(clamp(x, 0, W), v + 0.13 + tilt * 0.05 * Math.sin(t * 4.3 + v * 7)));
        }
        g.fill();
      }
      // The worn path down from the shore.
      const a = smallest(), b = folk[CROWD - 1].s;
      const edge = (v, way) => W / 2 + way * (a + (b - a) * v) * (0.3 + 0.07 * Math.sin(v * 17 + way)) + (a + (b - a) * v) * 0.16 * Math.sin(v * 8);
      g.fillStyle = clear(c.path, 0.72);
      g.beginPath();
      for (let v = 0; v <= 0.86; v += 0.02) g.lineTo(edge(v, -1), look.at(W / 2, v));
      g.quadraticCurveTo(W / 2, look.at(W / 2, 0.95), edge(0.86, 1), look.at(W / 2, 0.86));
      for (let v = 0.86; v >= 0; v -= 0.02) g.lineTo(edge(v, 1), look.at(W / 2, v));
      g.fill();
      // Tufts of grass, small and pale far off, long and dark close by.
      for (const [colour, alpha, n] of [[c.shade, 0.34, 900], [c.ridge, 0.42, 900], [c.grass[0], 0.5, 500]]) {
        for (let part = 0; part < 5; part++) {
          g.strokeStyle = clear(colour, alpha);
          g.lineWidth = Math.max(0.7, (a + (b - a) * (part / 5)) * 0.035);
          g.lineCap = "round";
          g.beginPath();
          for (let i = 0; i < n / 5; i++) {
            const v = (part + random()) / 4.6, x = random() * W, z = (a + (b - a) * v) * (0.12 + random() * 0.13), y = look.at(x, v);
            if (v < 0.9 && Math.abs(x - W / 2) < (a + (b - a) * v) * 0.8) continue;
            g.moveTo(x - z * 0.4, y); g.lineTo(x - z * 0.7, y - z);
            g.moveTo(x, y); g.lineTo(x, y - z * 1.35);
            g.moveTo(x + z * 0.4, y); g.lineTo(x + z * 0.75, y - z * 0.9);
          }
          g.stroke();
        }
      }
      trees(g, c, random);
      // Red anemones and daisies, the lilies of these fields, in the open grass.
      for (let i = 0; i < 520; i++) {
        const p = spots[Math.floor(random() * spots.length)];
        const z = p.s * (0.045 + random() * 0.035), y = look.at(p.x, p.v) - p.s * random() * 0.3;
        g.fillStyle = mix(["#f0523d", "#fff6e4", "#ffd34f", "#f58f9f"][i % 4], c.grass[1], 0.12);
        g.beginPath();
        g.arc(clamp(p.x + (random() - 0.5) * p.s, 0, W), y, Math.max(0.7, z), 0, TAU);
        g.fill();
      }
      const shade = g.createLinearGradient(0, front - unit * 2, 0, H);
      shade.addColorStop(0, clear(c.shade, 0));
      shade.addColorStop(1, clear(c.shade, 0.5));
      g.fillStyle = shade;
      g.fillRect(0, front - unit * 2, W, H - front + unit * 2);
      return s;
    }

    /** Olives, cypresses and date palms along the shore, thickest at the edges so the middle stays open. */
    function trees(g, c, random) {
      const unit = Math.min(H / 100, W / 90) * (options.stage ? 3.3 : 4.2);
      const places = [[0.008, 0], [0.03, 1], [0.052, 0], [0.09, 0], [0.128, 2], [0.143, 2], [0.2, 0], [0.285, 0], [0.7, 0], [0.752, 2], [0.8, 0], [0.852, 1], [0.866, 1], [0.905, 0], [0.945, 2], [0.985, 0]];
      for (const [at, kind] of places) {
        const x = W * at, z = unit * (0.42 + 0.58 * (Math.abs(at - 0.5) * 2) ** 3) * (0.85 + random() * 0.35), y = look.crest(x) + unit * 0.12;
        const bark = mix("#6b4a2f", c.tree[1], 0.3), lit = light(c.tree[0], 0.22);
        g.lineCap = "round";
        if (kind === 1) {
          for (const [colour, wide, dx] of [[c.tree[1], 0.2, 0], [c.tree[0], 0.1, 0.05]]) {
            g.fillStyle = colour;
            g.beginPath();
            g.moveTo(x + dx * z, y - z * 2);
            g.quadraticCurveTo(x + (dx + wide * 1.5) * z, y - z * 0.7, x + (dx + wide * 0.6) * z, y - z * 0.12);
            g.lineTo(x + (dx - wide * 0.6) * z, y - z * 0.12);
            g.quadraticCurveTo(x + (dx - wide * 1.5) * z, y - z * 0.7, x + dx * z, y - z * 2);
            g.fill();
          }
          continue;
        }
        const lean = (random() - 0.5) * z * 0.4;
        g.strokeStyle = bark;
        g.lineWidth = z * (kind === 2 ? 0.1 : 0.17);
        g.beginPath();
        g.moveTo(x, y);
        if (kind === 2) {
          const tx = x + lean, ty = y - z * 1.45;
          g.quadraticCurveTo(x + lean * 0.1, y - z * 0.8, tx, ty);
          g.stroke();
          for (const [colour, wide] of [[c.tree[1], 0.13], [c.tree[0], 0.07]]) {
            g.strokeStyle = colour;
            g.lineWidth = z * wide;
            g.beginPath();
            for (let i = 0; i < 9; i++) {
              const turn = -Math.PI * (0.04 + (i / 8) * 0.92), out = z * 0.62;
              g.moveTo(tx, ty);
              g.quadraticCurveTo(tx + Math.cos(turn) * out * 0.7, ty + Math.sin(turn) * out * 0.75, tx + Math.cos(turn) * out, ty + Math.sin(turn) * out * 0.42 + z * 0.2);
            }
            g.stroke();
          }
          continue;
        }
        g.quadraticCurveTo(x - z * 0.12, y - z * 0.4, x + z * 0.1, y - z * 0.85);
        g.moveTo(x - z * 0.02, y - z * 0.45);
        g.lineTo(x - z * 0.35, y - z * 0.85);
        g.stroke();
        for (const [colour, dy, k] of [[c.tree[1], 0, 1], [c.tree[0], -0.13, 0.82], [lit, -0.26, 0.5]]) {
          g.fillStyle = colour;
          g.beginPath();
          for (let i = 0; i < 7; i++) {
            const t = (i / 6) * 2 - 1, r = z * (0.36 - 0.12 * Math.abs(t)) * k;
            const bx = x + t * z * 0.62 * k, by = y - z * (1.02 + 0.24 * (1 - t * t)) + dy * z + (random() - 0.5) * z * 0.16;
            g.moveTo(bx + r, by);
            g.arc(bx, by, r, 0, TAU);
          }
          g.fill();
        }
      }
    }

    /** Long grass and flowers along the very front. */
    function paintNear(evening) {
      const top = Math.floor(look.front), s = surface(W, H - top), g = s.getContext("2d"), random = seeded(9);
      const z = (H - look.front) * 0.9, tall = H - top, late = (c) => (evening ? mix(c, "#7a5a2e", 0.32) : c);
      for (const [colour, n, up] of [["#2f6a36", 0.16, 0.5], ["#4b8c40", 0.13, 0.37], ["#7fb04f", 0.1, 0.24]]) {
        g.strokeStyle = late(colour);
        g.lineCap = "round";
        g.lineWidth = Math.max(1, z * 0.05);
        g.beginPath();
        for (let x = 0; x < W; x += z * n) {
          const px = x + random() * z * 0.2, h = z * up * (0.5 + random() * 0.7) * (0.5 + 0.7 * Math.abs((x / W) * 2 - 1) ** 2), lean = (random() - 0.5) * h * 0.7;
          g.moveTo(px, tall + 2);
          g.quadraticCurveTo(px + lean * 0.2, tall - h * 0.6, px + lean, tall - h);
        }
        g.stroke();
      }
      for (let i = 0; i < W / (z * 0.9); i++) {
        const x = random() * W, y = tall - z * (0.06 + random() * 0.24) * (0.6 + 0.7 * Math.abs((x / W) * 2 - 1)), r = z * (0.045 + random() * 0.03);
        const petal = ["#f0523d", "#fff8ec", "#ff7a66", "#ffd34f"][i % 4];
        g.fillStyle = evening ? mix(petal, "#e08a4a", 0.25) : petal;
        g.beginPath();
        for (let k = 0; k < 5; k++) { const a = (k / 5) * TAU + i, px = x + Math.cos(a) * r, py = y + Math.sin(a) * r; g.moveTo(px + r * 0.7, py); g.arc(px, py, r * 0.7, 0, TAU); }
        g.fill();
        g.fillStyle = petal === "#ffd34f" ? "#b3691f" : petal === "#fff8ec" ? "#f4b740" : "#3a1a1a";
        g.beginPath();
        g.arc(x, y, r * 0.55, 0, TAU);
        g.fill();
      }
      return s;
    }

    function offering(g) {
      const s = folk[CROWD - 1].s, x = W / 2, y = look.front + s * 0.06;
      g.save();
      g.translate(x, y);
      g.scale(s, s);
      g.fillStyle = "#12303a40";
      g.beginPath();
      g.ellipse(0, 0.03, 0.95, 0.27, 0, 0, TAU);
      g.fill();
      g.fillStyle = "#fff6e2";
      g.beginPath();
      g.moveTo(-0.62, -0.22);
      g.quadraticCurveTo(0, -0.28, 0.62, -0.22);
      g.quadraticCurveTo(0.8, 0, 0.88, 0.12);
      g.quadraticCurveTo(0, 0.24, -0.88, 0.12);
      g.quadraticCurveTo(-0.8, 0, -0.62, -0.22);
      g.fill();
      g.strokeStyle = "#c2452f";
      g.lineWidth = 0.025;
      g.beginPath();
      g.moveTo(-0.56, -0.18);
      g.quadraticCurveTo(0, -0.23, 0.56, -0.18);
      g.moveTo(-0.79, 0.09);
      g.quadraticCurveTo(0, 0.19, 0.79, 0.09);
      g.stroke();
      for (const [lx, ly] of [[-0.45, -0.1], [-0.16, -0.14], [-0.3, 0.02], [0.02, 0.04], [0.14, -0.12]]) loaf(g, lx, ly, 0.135);
      fish(g, 0.5, -0.1, 0.17, -0.12);
      fish(g, 0.44, 0.04, 0.17, 0.1);
      g.restore();
    }

    function sunAt() { return { x: W * 0.72, y: H * 0.115 + (look.horizon - H * 0.115 - H * 0.03) * hour ** 1.15, r: Math.min(H, W) * (0.032 + 0.012 * hour) }; }

    function paintBackdrop() {
      const g = backdrop.getContext("2d"), sky = g.createLinearGradient(0, 0, 0, look.horizon), sun = sunAt();
      DAY.sky.forEach((c, i) => sky.addColorStop([0, 0.55, 1][i], mix(c, DUSK.sky[i], hour)));
      g.globalAlpha = 1;
      g.fillStyle = sky;
      g.fillRect(0, 0, W, look.horizon + 2);
      const reach = Math.max(W, H) * (0.2 + 0.16 * hour), glow = g.createRadialGradient(sun.x, sun.y, sun.r * 0.6, sun.x, sun.y, reach);
      const warm = mix("#fff6d2", "#ffcf6e", hour);
      glow.addColorStop(0, clear(warm, 0.85));
      glow.addColorStop(0.3, clear(warm, 0.35));
      glow.addColorStop(1, clear(warm, 0));
      g.fillStyle = glow;
      g.fillRect(0, 0, W, look.horizon + 2);
      g.drawImage(ground, 0, 0);
      if (hour > 0.004) { g.globalAlpha = hour; g.drawImage(dusk, 0, 0); g.globalAlpha = 1; }
      painted = hour;
    }

    // ------------------------------------------------------------ Things that move

    function gatherProps() {
      const random = seeded(12), unit = H / 100;
      glints = [];
      for (let i = 0; i < 90; i++) {
        const t = random() ** 1.4, x = random() * W, y = look.horizon + unit * 0.5 + t * (look.crest(x) - look.horizon - unit * 1.6);
        glints.push({ x, y, w: unit * (0.5 + t * 2.2), phase: random() * TAU, speed: 0.6 + random() * 0.9, sun: false });
      }
      for (let i = 0; i < 34; i++) {
        const t = i / 34, y = look.horizon + unit * 0.4 + t * (look.crest(W * 0.72) - look.horizon - unit * 1.4);
        glints.push({ x: W * 0.72 + (random() - 0.5) * unit * (3 + t * 9), y, w: unit * (1.4 + t * 4.5), phase: random() * TAU, speed: 0.9 + random(), sun: true });
      }
      const cloudShapes = [[0.13, 0.15, 1.1, 5], [0.45, 0.075, 0.75, 4], [0.9, 0.21, 0.9, 5], [0.62, 0.25, 0.5, 3], [0.33, 0.255, 0.55, 4]];
      clouds = cloudShapes.map(([x, y, k, puffs], n) => {
        const z = Math.min(W * 0.1, H * 0.12) * k, heap = [];
        for (let i = 0; i < puffs + 2; i++) {
          const at = (i + 0.5) / (puffs + 2) + (random() - 0.5) * 0.12, up = Math.sin(at * Math.PI);
          heap.push([z * (0.55 + at * 2.7), z * 0.8, z * (0.34 + 0.2 * up + random() * 0.1), z * (0.14 + 0.52 * up * (0.6 + random() * 0.55))]);
        }
        heap.push([z * 1.9, z * 0.8, z * 1.45, z * 0.2]);
        const pages = [["#ffffff", "#eef4ee"], ["#fff0d6", "#ffb98a"]].map(([over, under]) => {
          const page = surface(z * 3.8, z), g = page.getContext("2d"), fade = g.createLinearGradient(0, z * 0.1, 0, z * 0.95);
          fade.addColorStop(0, over);
          fade.addColorStop(0.6, over);
          fade.addColorStop(1, under);
          g.fillStyle = fade;
          for (const [cx, cy, rx, ry] of heap) { g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, TAU); g.fill(); }
          g.globalCompositeOperation = "destination-out";
          const flat = g.createLinearGradient(0, z * 0.62, 0, z * 0.93);
          flat.addColorStop(0, "#00000000");
          flat.addColorStop(1, "#000000ff");
          g.fillStyle = flat;
          g.fillRect(0, 0, page.width, page.height);
          return page;
        });
        return { pages, x: x + 0.12, y: Math.min(y * (options.stage ? 1.15 : 0.62), (look.horizon - H * 0.075 - z) / H), speed: 0.0011 + n * 0.00025 };
      });
      const water = (look.crest(W * 0.4) - look.horizon) / unit;
      boats = [[0.31, 0.3, 0.8, "#fff4d8"], [0.42, 0.62, 1.25, "#e9875a"], [0.6, 0.42, 0.95, "#fff4d8"], [0.13, 0.5, 1.05, "#f4d489"], [0.9, 0.36, 0.8, "#fff8ea"]]
        .map(([x, t, k, sail], i) => ({ x, y: look.horizon + unit * water * t, z: unit * k * (options.stage ? 1.9 : 1.75) * Math.min(1, W / H + 0.25), sail, phase: i * 1.7, way: i % 2 ? 1 : -1 }));
      birds = Array.from({ length: 7 }, (_, i) => ({ x: random(), y: options.stage ? 0.335 + random() * 0.05 : 0.2 + random() * 0.07, z: unit * (0.55 + random() * 0.4), speed: 0.006 + random() * 0.006, phase: i * 0.9 }));
      const s = folk[CROWD - 1].s;
      twelve = DISCIPLES.map(([robe, wrap, kind], i) => {
        const side = i % 2, k = i >> 1, row = k % 2, out = row ? 1.5 + (k >> 1) * 1.3 : 0.95 + (k >> 1) * 1.3;
        const home = { x: W / 2 + (side ? 1 : -1) * Math.min(out * s, W * 0.46), y: look.front + (row ? 0.02 : -0.72) * s };
        return { side, k, kind, home, x: home.x, y: home.y, stride: 0, walking: false, turn: side ? -1 : 1,
          c: clothes(robe, wrap, kind === ELDER || kind === SCARF ? "#fff3d6" : wrap, SKINS[i % 5], kind === ELDER ? "#f4eee2" : HAIR[i % 4], false), basket: BASKETS[i] };
      });
    }

    const sizeAt = (y) => { const a = smallest(), b = folk[CROWD - 1].s; return a + (b - a) * clamp((y - look.high) / (look.front - look.high), 0, 1.15); };

    /** Disciples stand among those next in line, spread across the hill, and come back down when everyone has eaten. */
    function sendDisciples(all) {
      for (const side of [0, 1]) {
        const mine = twelve.filter((d) => d.side === side), n = fed[side], line = sides[side];
        if (n < 1 || n >= SIDE) { for (const d of mine) d.goal = d.home; continue; }
        // Each finishes the walk he is on before he is sent on, so nobody jitters between two places.
        const free = mine.filter((d) => all || !d.goal || d.goal === d.home || !d.walking);
        if (!free.length) continue;
        const next = line.slice(Math.max(0, n - 160), n + 160).sort((p, q) => p.x - q.x);
        mine.forEach((d, i) => {
          if (!free.includes(d)) return;
          const p = next[Math.floor(((i + 0.5) / mine.length) * next.length)];
          let best = null, least = Infinity;
          for (const q of spots) {
            if (q.side !== side || q.x < q.s || q.x > W - q.s) continue;
            const gap = Math.abs(q.x - p.x) + Math.abs(look.at(q.x, q.v) - p.y) * 2;
            if (gap < least && !mine.some((o, j) => (j < i || !free.includes(o)) && o !== d && o.goal && Math.abs(o.goal.x - q.x) < q.s * 1.3)) { least = gap; best = q; }
          }
          d.goal = best ? { x: best.x, y: look.at(best.x, best.v) } : d.home;
        });
      }
    }

    function moveDisciples(dt, jump) {
      for (const d of twelve) {
        const goal = d.goal ?? d.home, dx = goal.x - d.x, dy = goal.y - d.y, gap = Math.hypot(dx, dy * 1.6), s = sizeAt(d.y);
        if (jump || gap < s * 0.05) { d.x = goal.x; d.y = goal.y; d.walking = false; continue; }
        const go = Math.min(1, (Math.max(gap * 1.5, s * 1.4) * dt) / gap);
        d.x += dx * go; d.y += dy * go;
        d.stride += Math.min(dt * 7, (gap * go * 3.4) / s);
        d.walking = true;
        if (Math.abs(dx) > s * 0.8) d.turn = dx > 0 ? 1 : -1;
      }
    }

    function drawDisciple(g, d, now) {
      const s = Math.max(sizeAt(d.y) * 1.1, Math.min(W, H) * 0.02), up = joy >= 0 && now - joy < 6500 && !d.walking;
      stampShade(g, d.x, d.y, s);
      g.save();
      g.translate(d.x, d.y - (up ? Math.abs(Math.sin(now / 230 + d.k)) * s * 0.05 : 0));
      g.scale(s, s);
      upright(g, d.c, d.kind, d.turn, d.walking ? d.stride : null, up ? JOY : FED, s > 20, d.basket);
      g.restore();
    }

    function stampShade(g, x, y, s) {
      g.fillStyle = "#12303a55";
      g.beginPath();
      g.ellipse(x, y, s * 0.36, s * 0.1, 0, 0, TAU);
      g.fill();
    }

    /** Someone walking in to find a place. Those further up come over the hill from the shore. */
    function setOut(p, now) {
      const s = p.s, sideways = (p.side ? W - p.x : p.x) / s + 1, over = Math.log(Math.max(1.01, p.s / smallest())) * 9 + 1.5;
      const start = sideways < over ? { x: p.side ? W + s : -s, y: p.y + (p.r - 0.5) * s } : { x: p.x + (p.r - 0.5) * W * 0.1, y: look.crest(p.x) + 1 };
      const length = clamp(Math.min(sideways, over) / 1.5, 1.4, 9) * 1000 * (0.85 + p.r * 0.3);
      p.walking = true;
      walkers.push({ p, x0: start.x, y0: start.y, x: start.x, y: start.y, began: now, length, dim: clothes(...DYES[p.dye], SKINS[p.dye % 5], p.kind === ELDER ? "#f1eadb" : HAIR[p.dye % 4], true) });
    }

    function callIn(now, dt) {
      if (called < gathered) {
        owed += pace * dt;
        while (owed >= 1 && called < gathered) {
          const p = arrivals[called++];
          owed--;
          if (p.here || p.fed) { p.here = true; continue; }
          if (walkers.length < 170) setOut(p, now);
          else { p.here = true; check(p, now); }
        }
      }
      for (let i = walkers.length - 1; i >= 0; i--) {
        const w = walkers[i], t = clamp((now - w.began) / w.length, 0, 1);
        const way = t < 0.85 ? t / 0.925 : 1 - (1 - t) ** 2 / 0.2775; // a steady walk that slows at the end
        w.x = w.x0 + (w.p.x - w.x0) * way;
        w.y = w.y0 + (w.p.y - w.y0) * way;
        if (t >= 1 || w.p.fed) { w.p.walking = false; w.p.here = true; check(w.p, now); walkers.splice(i, 1); }
      }
    }

    function drawWalker(g, w, now) {
      const s = sizeAt(w.y), turn = w.p.x > w.x0 ? 1 : -1;
      g.save();
      g.translate(w.x, w.y);
      g.scale(s, s);
      upright(g, w.dim, w.p.kind, turn, now / 150 + w.p.r * 9, HUNGRY, s > 26, null);
      g.restore();
    }

    /** Puts back the people sitting nearer to us than something just drawn at x, y. */
    function coverUp(g, x, y, s) {
      const l = Math.floor(x - s * 0.55), t = Math.floor(y - s * 1.75), w = Math.ceil(s * 1.1), h = Math.ceil(s * 1.85), found = [];
      for (const tile of tiles) {
        if (tile.y > t + h || tile.y + tile.h < t || tile.x > l + w || tile.x + tile.w < l) continue;
        for (const p of tile.list) if (p.shown >= 0 && p.py > y && p.py - p.size * 1.3 < t + h && p.px + p.size * 0.62 > l && p.px - p.size * 0.62 < l + w) found.push(p);
      }
      if (!found.length) return;
      found.sort((p, q) => p.i - q.i);
      g.save();
      g.beginPath();
      g.rect(l, t, w, h);
      g.clip();
      let before = null;
      for (const p of found) { if (p !== before) stamp(g, art(p, p.shown), p.px, p.py); before = p; }
      g.restore();
    }

    function drawNearest(g, now, moving) {
      const crossing = [...twelve.map((d) => ({ y: d.y, d })), ...walkers.map((w) => ({ y: w.y, w }))].sort((p, q) => p.y - q.y);
      const line = live[0]?.y ?? Infinity;
      let next = 0;
      const pass = (limit, covered) => {
        for (; next < crossing.length && crossing[next].y <= limit; next++) {
          const { d, w } = crossing[next], who = d ?? w;
          if (d) drawDisciple(g, d, now); else drawWalker(g, w, now);
          if (covered) coverUp(g, who.x, who.y, sizeAt(who.y));
        }
      };
      pass(line, true);
      const t = now / 1000;
      for (const p of live) if (p.here || p.fed) stamp(g, p.fed ? p.warm : p.shade, p.px, p.py);
      for (const p of live) {
        pass(p.y, false);
        let m = mood(p, now);
        if (m < 0) continue;
        if (m === FED || m === EATING) m = moving ? ((t * 0.16 + p.r * 7) % 1 < 0.28 ? EATING : FED) : m;
        const picture = art(p, m);
        if (!moving) { stamp(g, picture, p.px, p.py); continue; }
        const hop = m === JOY ? Math.abs(Math.sin(t * 7 + p.r * 5)) * p.size * 0.13 : 0;
        const lean = Math.sin(t * (0.5 + p.r * 0.4) + p.r * 40) * (p.fed ? 0.028 : 0.012);
        g.setTransform(1, lean * 0.2, -lean, 1, p.px, p.py - hop);
        stamp(g, picture, 0, 0);
        g.setTransform(1, 0, 0, 1, 0, 0);
      }
      pass(Infinity, false);
    }

    function drawSkyLife(g, now, moving) {
      const t = moving ? now / 1000 : 0, sun = sunAt(), low = Math.min(look.farRidge(sun.x), look.nearRidge(sun.x));
      g.save();
      if (sun.y + sun.r > low - H * 0.02) {
        g.beginPath();
        g.moveTo(sun.x - sun.r * 1.2, 0);
        for (let x = sun.x - sun.r * 1.2; x <= sun.x + sun.r * 1.2; x += 6) g.lineTo(x, Math.min(look.farRidge(x), look.nearRidge(x)) + 1);
        g.lineTo(sun.x + sun.r * 1.2, 0);
        g.clip();
      }
      g.fillStyle = mix("#fffbe6", "#fff0b0", Math.round(hour * 50) / 50);
      g.beginPath();
      g.arc(sun.x, sun.y, sun.r, 0, TAU);
      g.fill();
      g.restore();
      for (const c of clouds) {
        const w = c.pages[0].width, x = Math.round(((((c.x + t * c.speed) % 1.25) + 1.25) % 1.25) * (W + w)) - w, y = Math.round(c.y * H);
        if (hour < 0.98) { g.globalAlpha = 0.72 * (1 - hour); g.drawImage(c.pages[0], x, y); }
        if (hour > 0.02) { g.globalAlpha = 0.66 * hour; g.drawImage(c.pages[1], x, y); }
      }
      g.fillStyle = mix(DAY.glint, DUSK.glint, hour);
      for (const s of glints) {
        const shine = Math.max(0, Math.sin(t * s.speed + s.phase)) ** 2 * (s.sun ? 0.35 + 0.6 * hour : 0.5);
        if (shine < 0.03) continue;
        g.globalAlpha = shine;
        g.fillRect(s.x - s.w / 2, s.y, s.w, Math.max(1, H * 0.0016));
      }
      g.globalAlpha = 1;
      for (const b of boats) drawBoat(g, b, t);
      g.strokeStyle = mix("#5b7f8c", "#8a6a68", hour);
      g.lineCap = "round";
      for (const b of birds) {
        const x = ((b.x + t * b.speed) % 1.1) * W * 1.05 - W * 0.05, y = H * b.y + Math.sin(t * 0.5 + b.phase) * b.z, flap = Math.sin(t * 5 + b.phase) * 0.35 * (Math.sin(t * 0.7 + b.phase) > -0.2 ? 1 : 0.1);
        g.lineWidth = Math.max(1, b.z * 0.16);
        g.beginPath();
        g.moveTo(x - b.z, y - b.z * (0.25 + flap));
        g.quadraticCurveTo(x - b.z * 0.4, y - b.z * 0.35, x, y);
        g.quadraticCurveTo(x + b.z * 0.4, y - b.z * 0.35, x + b.z, y - b.z * (0.25 + flap));
        g.stroke();
      }
    }

    function drawBoat(g, b, t) {
      const x = W * b.x + Math.sin(t * 0.05 + b.phase) * W * 0.02, y = b.y + Math.sin(t * 0.9 + b.phase) * b.z * 0.05;
      g.save();
      g.translate(x, y);
      g.rotate(Math.sin(t * 0.7 + b.phase) * 0.025);
      g.scale(b.z * b.way, b.z);
      g.fillStyle = clear(mix("#2b6d84", "#8d5f63", hour), 0.4);
      g.beginPath();
      g.ellipse(0, 0.16, 1.15, 0.13, 0, 0, TAU);
      g.fill();
      g.strokeStyle = "#5d3820";
      g.lineWidth = 0.07;
      g.beginPath();
      g.moveTo(0.05, 0);
      g.lineTo(0.05, -1.75);
      g.stroke();
      g.fillStyle = mix(b.sail, "#ffd9a0", hour * 0.5);
      g.beginPath();
      g.moveTo(0.1, -1.7);
      g.quadraticCurveTo(0.95, -1.1, 0.85, -0.3);
      g.lineTo(0.1, -0.24);
      g.fill();
      g.fillStyle = mix(deep(b.sail, 0.14), "#ffd9a0", hour * 0.4);
      g.beginPath();
      g.moveTo(0, -1.55);
      g.quadraticCurveTo(-0.55, -0.9, -0.5, -0.28);
      g.lineTo(0, -0.24);
      g.fill();
      g.fillStyle = mix("#8a5427", "#6b3b28", hour);
      g.beginPath();
      g.moveTo(-1.1, -0.26);
      g.quadraticCurveTo(0, -0.02, 1.12, -0.32);
      g.quadraticCurveTo(0.85, 0.22, 0.45, 0.22);
      g.lineTo(-0.5, 0.22);
      g.quadraticCurveTo(-0.95, 0.16, -1.1, -0.26);
      g.fill();
      g.strokeStyle = "#f0cf94";
      g.lineWidth = 0.06;
      g.beginPath();
      g.moveTo(-1.08, -0.24);
      g.quadraticCurveTo(0, 0, 1.1, -0.3);
      g.stroke();
      g.restore();
    }

    // Bread on its way from one pair of hands to the next, and the warmth where it lands.
    function share(p, from, now) {
      if (glows.length < 44 && p.i % 4 === 0) glows.push({ x: p.px, y: p.py - p.size * 0.45, s: p.size, began: now, length: 650 });
      if (!from || flights.length >= 40 || p.i % 3) return;
      let hands = { x: from.px, y: from.py - from.size * 0.4 };
      if (p.i % 2) {
        const giver = twelve.reduce((a, b) => (Math.hypot(b.x - p.px, b.y - p.py) < Math.hypot(a.x - p.px, a.y - p.py) ? b : a));
        hands = { x: giver.x, y: giver.y - sizeAt(giver.y) * 0.95 };
      }
      flights.push({ hands, p, began: now, length: 560 });
    }

    let ember = null;
    function drawWarmth(g, now) {
      if (glows.length || flights.length) {
        if (!ember) {
          ember = surface(64, 64);
          const e = ember.getContext("2d"), glow = e.createRadialGradient(32, 32, 0, 32, 32, 32);
          glow.addColorStop(0, "#ffdf8acc");
          glow.addColorStop(0.4, "#ffc35055");
          glow.addColorStop(1, "#ffb84000");
          e.fillStyle = glow;
          e.fillRect(0, 0, 64, 64);
        }
        g.globalCompositeOperation = "lighter";
        glows = glows.filter((s) => {
          const t = (now - s.began) / s.length;
          if (t >= 1) return false;
          const r = s.s * (1.6 + t * 1.6);
          g.globalAlpha = Math.max(0, Math.sin(Math.max(0, t) * Math.PI)) * 0.13;
          g.drawImage(ember, s.x - r, s.y - r * 0.8, r * 2, r * 1.6);
          return true;
        });
        g.globalAlpha = 1;
        g.globalCompositeOperation = "source-over";
      }
      flights = flights.filter((f) => {
        const t = (now - f.began) / f.length;
        if (t >= 1) return false;
        const k = Math.max(0, t), s = f.p.size, x = f.hands.x + (f.p.px - f.hands.x) * k;
        const y = f.hands.y + (f.p.py - s * 0.4 - f.hands.y) * k - Math.sin(k * Math.PI) * s * 1.5, r = Math.max(s * 0.24, H * 0.004);
        g.drawImage(ember, x - r * 3, y - r * 3, r * 6, r * 6);
        loaf(g, x, y, r);
        return true;
      });
    }

    function basketSpot(i) {
      const w = Math.min(W * 0.05, (H - look.front) * 0.9), k = Math.floor(i / 2), side = i % 2 ? 1 : -1;
      const room = Math.min(W * 0.068, w * 1.42), middle = Math.min(folk[CROWD - 1].s * 1.05, W * 0.06);
      return { x: W / 2 + side * (middle + room * (k + 0.45)), y: H - (H - look.front) * (0.07 + (k % 2) * 0.1), w };
    }

    let basketArt = null;
    function drawBaskets(g, dt, jump) {
      if (full < 0) return;
      const w = basketSpot(0).w, left = Math.round(w * 0.75), up = Math.round(w * 1.45);
      basketArt ??= BASKETS.map((design) => [0, 1].map((f) => {
        const page = surface(w * 1.5, w * 1.6), b = page.getContext("2d");
        b.translate(left, up);
        b.scale(w, w);
        weave(b, design, f, true);
        return page;
      }));
      for (const i of [2, 3, 6, 7, 10, 11, 0, 1, 4, 5, 8, 9]) {
        // They fill one after another, not all at once.
        const goal = i < full && (jump || i === 0 || heaps[i - 1] > 0.45) ? 1 : 0, spot = basketSpot(i), x = Math.round(spot.x), y = Math.round(spot.y);
        // Once it gets there it stays there: a full basket must not empty and fill again, which looks like shaking.
        if (jump) heaps[i] = goal;
        else if (heaps[i] < goal) heaps[i] = Math.min(goal, heaps[i] + dt * 1.1);
        else if (heaps[i] > goal) heaps[i] = Math.max(goal, heaps[i] - dt * 2);
        const h = heaps[i], moving = h > 0 && h < 1;
        g.fillStyle = "#0f2a2670";
        g.beginPath();
        g.ellipse(x, y, w * 0.5, w * 0.1, 0, 0, TAU);
        g.fill();
        g.save();
        g.translate(x, y);
        // The bread rises gently inside a basket that does not move.
        if (moving) { g.scale(w, w); weave(g, BASKETS[i], h * h * (3 - 2 * h), true); }
        else g.drawImage(basketArt[i][h ? 1 : 0], -left, -up);
        g.restore();
      }
    }

    let doves = [];
    function drawDoves(g, now) {
      if (!doves.length) return;
      doves = doves.filter((b) => {
        const t = (now - b.began) / b.length;
        if (t >= 1) return false;
        if (t < 0) return true;
        const x = b.x + b.dx * t + Math.sin(t * 5 + b.phase) * b.z, y = b.y - b.dy * (1 - (1 - t) ** 1.7), z = b.z * (1 - t * 0.45), flap = Math.sin(now / 62 + b.phase);
        g.globalAlpha = Math.min(1, t * 8, (1 - t) * 5);
        g.save();
        g.translate(x, y);
        g.scale(b.dx < 0 ? -z : z, z);
        g.fillStyle = "#e9dcc6";
        g.beginPath();
        g.moveTo(0.2, -0.05);
        g.quadraticCurveTo(-0.1, -0.5 * flap - 0.4, -0.55, -0.95 * flap - 0.15);
        g.quadraticCurveTo(-0.5, -0.2 * flap, -0.3, 0.08);
        g.fill();
        g.fillStyle = "#fffdf6";
        g.beginPath();
        g.moveTo(0.72, -0.06);
        g.quadraticCurveTo(0.45, -0.3, 0.1, -0.14);
        g.quadraticCurveTo(-0.4, -0.02, -0.95, 0.06);
        g.quadraticCurveTo(-0.5, 0.3, 0.1, 0.2);
        g.quadraticCurveTo(0.5, 0.14, 0.72, -0.06);
        g.fill();
        g.beginPath();
        g.moveTo(0.28, -0.02);
        g.quadraticCurveTo(0.2, -0.7 * flap - 0.2, -0.3, -1.15 * flap - 0.05);
        g.quadraticCurveTo(-0.42, -0.25 * flap, -0.25, 0.1);
        g.fill();
        g.restore();
        return true;
      });
      g.globalAlpha = 1;
    }

    // ------------------------------------------------------------ Each frame

    function paint(now, dt, moving) {
      if (!W) return;
      if (Math.abs(hour - painted) > (hour === hourGoal ? 0 : 0.024)) paintBackdrop();
      if (!moving) mend(Infinity);
      else if (now - mended > (pulse > 30 ? 90 : 40)) { mended = now; mend(3500); }
      const g = ctx;
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.globalAlpha = 1;
      g.drawImage(backdrop, 0, 0);
      drawSkyLife(g, now, moving);
      for (const strip of people) g.drawImage(strip.g.canvas, 0, strip.y);
      drawNearest(g, now, moving);
      const veil = DUSK.veil * hour;
      if (veil > 0.005) { g.fillStyle = clear("#ff9a3c", veil); g.fillRect(0, look.high, W, H - look.high); }
      offering(g);
      drawBaskets(g, dt, !moving);
      const edge = Math.floor(look.front);
      g.drawImage(near[0], 0, edge);
      if (hour > 0.02) { g.globalAlpha = hour; g.drawImage(near[1], 0, edge); g.globalAlpha = 1; }
      drawWarmth(g, now);
      drawDoves(g, now);
    }

    function tick(now) {
      raf = 0;
      if (gone || still()) return;
      const busy = climb || walkers.length || called < gathered || joy >= 0 || glows.length || doves.length || dirty.size || (full >= 0 && heaps.some((h, i) => h !== (i < full ? 1 : 0))) || twelve.some((d) => d.walking);
      raf = requestAnimationFrame(tick);
      pulse += (Math.min(200, now - before) - pulse) * 0.05;
      before = now;
      // Sixty pictures a second when something is happening, thirty when it is quiet, fewer on a tired laptop.
      if (now - last < (busy ? 15 : pulse > 30 ? 90 : 31)) return;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (!busy) prepare();
      if (climb) stepFeed(now);
      callIn(now, dt);
      if (hour !== hourGoal) hour = hour < hourGoal ? Math.min(hourGoal, hour + dt * 0.13) : Math.max(hourGoal, hour - dt * 0.3);
      if (joy >= 0 && now - waved > (pulse > 30 ? 160 : 70)) {
        waved = now;
        if (now - joy > 9500) joy = -1;
        for (const p of folk) if (p.fed) check(p, now);
      }
      moveDisciples(dt, false);
      paint(now, dt, true);
    }

    /** Shows how things stand right now, with nothing moving. */
    function rest() {
      const now = performance.now();
      for (const w of walkers) w.p.walking = false;
      walkers = []; flights = []; glows = []; doves = [];
      joy = -1;
      while (called < gathered) arrivals[called++].here = true;
      hour = hourGoal;
      for (const p of folk) check(p, now);
      sendDisciples(true);
      moveDisciples(0, true);
      paint(now, 0, false);
    }

    function wake() {
      if (gone || !W) return;
      if (still()) { cancelAnimationFrame(raf); raf = 0; if (climb) landFeed(); if (!document.hidden) rest(); return; }
      if (!raf) { last = before = performance.now(); raf = requestAnimationFrame(tick); }
    }

    // ------------------------------------------------------------ Feeding

    function setFed(left, right, now, passing) {
      [left, right].forEach((n, side) => {
        const line = sides[side];
        if (line.length) {
          for (let i = fed[side]; i < n; i++) {
            const p = line[i];
            p.fed = true;
            check(p, now);
            if (passing && (p.size > 13 || i % 3 === 0)) share(p, i > 60 ? line[i - 20 - (i * 7) % 40] : null, now);
          }
          for (let i = fed[side] - 1; i >= n; i--) { line[i].fed = false; check(line[i], now); }
        }
        fed[side] = n;
      });
      if (!manual) hourGoal = 0.88 * (total() / CROWD) ** 1.15;
    }

    const report = (tell) => tell?.(total(), fed[0], fed[1]);

    function stepFeed(now) {
      const c = climb, t = clamp((now - c.began) / c.length, 0, 1);
      if (t >= 1) { landFeed(); return; }
      const ease = 1 - (1 - t) ** 2.2;
      setFed(...[0, 1].map((i) => Math.round(c.from[i] + (c.to[i] - c.from[i]) * ease)), now, c.up);
      if (now - sent > 500) { sent = now; sendDisciples(); }
      report(c.tell);
    }

    function landFeed() {
      const c = climb;
      if (!c) return;
      climb = null;
      clearTimeout(landing);
      setFed(...c.to, performance.now(), false);
      sendDisciples(true);
      report(c.tell);
    }

    function climbTo(to, tell, instant) {
      clearTimeout(landing);
      climb = null;
      const change = to[0] + to[1] - total();
      if (instant || !W || still() || (to[0] === fed[0] && to[1] === fed[1])) {
        setFed(...to, performance.now(), false);
        if (instant && W) { hour = hourGoal; sendDisciples(true); moveDisciples(0, true); glows = []; flights = []; mend(Infinity); paint(performance.now(), 0, !still()); }
        report(tell);
        wake();
        return;
      }
      // A handful takes a second or so; the whole hillside takes about six.
      const length = change < 0 ? 600 : 1000 + Math.abs(change) * 0.95;
      climb = { from: [...fed], to, tell, began: performance.now(), length, up: change > 0 };
      // Lands even if the browser stops drawing, for example behind another window.
      landing = setTimeout(() => { if (climb) { landFeed(); wake(); } }, length + 500);
      wake();
    }

    const whole = (n, most) => clamp(Math.round(Number(n) || 0), 0, most);

    /** Feeds the crowd up to `target` people, telling `onCount` the running number. Going down undoes it. */
    function feed(target, onCount, instant) {
      const n = whole(target, CROWD), now = total();
      let left = Math.ceil(n / 2);
      // Nobody already fed goes hungry when the number goes up, even if one side was ahead.
      left = n >= now ? clamp(left, fed[0], n - fed[1]) : clamp(left, n - fed[1], fed[0]);
      left = clamp(left, n - SIDE, SIDE);
      climbTo([left, n - left], onCount, instant);
    }

    /** The same with the hill split down the middle, up to 2,500 on each side. */
    function feedSides(left, right, onCount, instant) { climbTo([whole(left, SIDE), whole(right, SIDE)], onCount, instant); }

    // ------------------------------------------------------------ The rest of what a page can ask for

    /** How much of the crowd has come, from 0 to 1. */
    function arrive(share, instant) {
      const goal = whole(clamp(Number(share) || 0, 0, 1) * CROWD, CROWD), now = performance.now();
      gathered = goal;
      if (!arrivals.length) { called = goal; return; }
      if (goal < called) {
        for (let i = goal; i < called; i++) { const p = arrivals[i]; p.here = false; p.walking = false; check(p, now); }
        walkers = walkers.filter((w) => w.p.walking);
        called = goal;
      }
      if (instant || still()) {
        for (const w of walkers) { w.p.walking = false; w.p.here = true; check(w.p, now); }
        walkers = [];
        for (; called < goal; called++) { arrivals[called].here = true; check(arrivals[called], now); }
        if (W) { mend(Infinity); paint(now, 0, !still()); }
      } else {
        const more = goal - called;
        pace = more / (more > 400 ? 5 : 1.4);
      }
      wake();
    }

    /** How many of the twelve baskets are full. `instant` skips watching them fill. */
    function baskets(n, instant) {
      full = whole(n, 12);
      if (instant) for (let i = 0; i < 12; i++) heaps[i] = i < full ? 1 : 0;
      wake();
    }

    /** The time of day: 0 is bright afternoon, 1 is golden sunset. */
    function setHour(t) {
      hourGoal = clamp(Number(t) || 0, 0, 1);
      if (performance.now() - born < 400) hour = hourGoal;
      wake();
    }

    /** A wave of joy across everyone who has eaten, with doves going up from the trees. */
    function celebrate() {
      if (!W || still()) { if (!manual) hourGoal = 1; wake(); return; }
      const now = performance.now(), random = seeded(Math.floor(now)), unit = Math.min(H, W) / 100;
      joy = now;
      if (!manual) hourGoal = 1;
      doves = Array.from({ length: 26 }, (_, i) => {
        const side = i % 2 ? 1 : -1, x = W / 2 + side * W * (0.2 + random() * 0.29);
        return { x, y: look.crest(clamp(x, 0, W)) - unit, dx: side * W * (0.06 + random() * 0.22), dy: H * (options.stage ? 0.06 + random() * 0.17 : 0.12 + random() * 0.22), z: unit * (1.1 + random() * 0.7), phase: random() * TAU, began: now + 200 + random() * 2600, length: 4200 + random() * 2400 };
      });
      wake();
    }

    function build() {
      const box = canvas.getBoundingClientRect(), w = Math.round(box.width), h = Math.round(box.height);
      if (!w || !h) return;
      cssW = w; cssH = h;
      // Sharp on good screens, but never more than about 3 million dots to fill.
      const scale = Math.min(window.devicePixelRatio || 1, 3, Math.sqrt(3.2e6 / (w * h)));
      W = canvas.width = Math.round(w * scale);
      H = canvas.height = Math.round(h * scale);
      walkers = []; flights = []; glows = []; doves = []; basketArt = null;
      measure();
      settle();
      dress();
      lay();
      ground = paintLand(DAY, false);
      dusk = paintLand(DUSK, true);
      backdrop = surface(W, H);
      near = [paintNear(false), paintNear(true)];
      gatherProps();
      sendDisciples(true);
      moveDisciples(0, true);
      painted = -1;
      const now = performance.now();
      for (const p of folk) check(p, now);
      mend(Infinity);
      began = true;
      paint(now, 0, !still());
      wake();
    }

    function resize() {
      const box = canvas.getBoundingClientRect(), w = Math.round(box.width), h = Math.round(box.height);
      if (gone || !w || !h) return;
      clearTimeout(waiting);
      // A phone's keyboard only makes the scene shorter. Show the middle of it, instead of drawing everyone again twice a question.
      const shorter = began && w === cssW && w < 700 && h < cssH;
      canvas.style.objectPosition = shorter ? "50% 42%" : "50% 100%";
      if (shorter || (w === cssW && h === cssH)) return;
      if (!began) build(); else waiting = setTimeout(build, 180);
    }

    canvas.style.objectFit = "cover"; // while a new size settles, crop instead of stretching people
    canvas.style.objectPosition = "50% 100%";
    const sizes = new ResizeObserver(resize), sight = new IntersectionObserver((list) => { seen = list[list.length - 1].isIntersecting; wake(); });
    sizes.observe(canvas);
    sight.observe(canvas);
    document.addEventListener("visibilitychange", wake);
    calm.addEventListener("change", wake);
    resize();

    function destroy() {
      gone = true;
      cancelAnimationFrame(raf);
      clearTimeout(landing);
      clearTimeout(waiting);
      sizes.disconnect();
      sight.disconnect();
      document.removeEventListener("visibilitychange", wake);
      calm.removeEventListener("change", wake);
    }

    return { feed, feedSides, arrive, baskets, hour: setHour, celebrate, destroy };
  }

  globalThis.LF_createCrowd = createCrowd;
})();
