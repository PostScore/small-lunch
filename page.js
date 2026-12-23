// Small things every page shares: safe text, saved settings, and Bible verses.
(() => {
  const escape = (text) => String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  // Everything stays on this device. If the browser blocks saving, the game still works.
  // What could not be saved is kept here until the page closes, and is newer than anything saved before it.
  const unsaved = new Map();
  const store = {
    get(key) {
      if (unsaved.has(key)) return unsaved.get(key);
      try { return JSON.parse(localStorage.getItem(`loaves.${key}`) ?? "null"); } catch { return null; }
    },
    set(key, value) {
      try { localStorage.setItem(`loaves.${key}`, JSON.stringify(value)); unsaved.delete(key); } catch { unsaved.set(key, value); }
    },
    /** False once something could not be saved. */
    works: () => unsaved.size === 0,
  };

  const DEFAULTS = { seconds: 25, help: true, sound: false, large: false };
  const settings = () => ({ ...DEFAULTS, ...store.get("settings") });
  const change = (part) => store.set("settings", { ...settings(), ...part });

  // The verses are a big file, so they load the first time one is needed.
  let loading;
  function verses() {
    loading ??= new Promise((done) => {
      if (globalThis.LF_VERSES) return done(globalThis.LF_VERSES);
      const script = document.createElement("script");
      script.src = "verses.js";
      script.onload = () => done(globalThis.LF_VERSES ?? {});
      script.onerror = () => { loading = undefined; done({}); };
      document.head.append(script);
    });
    return loading;
  }
  /** The words of a reference in the King James Version, or "" when it is not available. */
  const verse = async (ref) => (await verses())[ref] ?? "";

  globalThis.LF_PAGE = { escape, store, settings, change, verse };
})();
