// Small Lunch as a Windows app: one file with the game inside. tools/build-exe.mjs turns this into the exe.
// It serves the game to this computer only, shows it in a window of its own, and closes when the last window does.
// The network is used only after a church leader chooses to let phones join.
import { spawn } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { networkInterfaces } from "node:os";
import { join } from "node:path";
import { getAsset, getAssetKeys } from "node:sea";
import { addresses, createGame, outward } from "./server.mjs";

// Progress is saved per address, so the first of these that is free is always used.
const PORTS = [5196, 5197, 5198];
const inside = new Set(getAssetKeys());
const source = async (name) => (inside.has(name) ? { stamp: "inside", body: () => Buffer.from(getAsset(name)) } : null);
const wait = (ms) => new Promise((done) => setTimeout(done, ms));

/** Says something in an ordinary Windows message box. There is no other place to say it before the window opens. */
function tell(message) {
  const words = message.replaceAll("'", "''");
  return new Promise((done) => {
    spawn("powershell", ["-NoProfile", "-Command", `Add-Type -AssemblyName PresentationFramework; [void][System.Windows.MessageBox]::Show('${words}', 'Small Lunch')`], { windowsHide: true, stdio: "ignore" }).once("error", done).once("exit", done);
  });
}

/** Edge or Chrome, which can show a page as a window without tabs or an address bar. */
function browser() {
  const { ProgramFiles, LOCALAPPDATA } = process.env, x86 = process.env["ProgramFiles(x86)"];
  return [[x86, "Microsoft/Edge/Application/msedge.exe"], [ProgramFiles, "Microsoft/Edge/Application/msedge.exe"], [ProgramFiles, "Google/Chrome/Application/chrome.exe"], [x86, "Google/Chrome/Application/chrome.exe"], [LOCALAPPDATA, "Google/Chrome/Application/chrome.exe"]]
    .filter(([folder]) => folder).map(([folder, file]) => join(folder, file)).find(existsSync);
}

const profile = join(process.env.LOCALAPPDATA ?? process.cwd(), "Small Lunch", "window");
// A shortcut can say where the window goes, for a computer that always uses the same projector: --window-position=1920,0
const placed = process.argv.filter((each) => /^--window-(?:position|size)=-?\d+,-?\d+$/.test(each));
const open = (port) => {
  const url = `http://localhost:${port}/`, program = browser();
  if (!program) return spawn("cmd", ["/c", "start", "", url], { windowsHide: true, stdio: "ignore" });
  mkdirSync(profile, { recursive: true });
  // Its own settings folder keeps the game apart from everyday browsing, and lets us tell when its windows are gone.
  return spawn(program, [`--app=${url}`, `--user-data-dir=${profile}`, "--window-size=1280,860", ...placed, "--no-first-run", "--no-default-browser-check", "--disable-background-mode", "--disable-extensions", "--disable-sync"], { stdio: "ignore" });
};

/** True when Small Lunch is already open on this port. */
const ours = async (port) => {
  try { return (await (await fetch(`http://127.0.0.1:${port}/api/rooms`, { signal: AbortSignal.timeout(1500) })).json()).app === "Small Lunch"; } catch { return false; }
};

async function start() {
  let found = [], port = 0;
  const game = createGame({
    source, app: "Small Lunch", address: () => found[0]?.address ?? "",
    async joinNetwork() {
      const look = async () => { found = addresses(networkInterfaces(), await outward()); };
      try { await game.listen(port, "0.0.0.0"); } catch { return false; }
      await look();
      // Wi-Fi can come back with a different address, so keep checking.
      setInterval(look, 15_000).unref();
      return true;
    },
  });
  for (const each of PORTS) {
    if (await ours(each)) return void open(each);
    try { port = await game.listen(each, "127.0.0.1"); break; } catch (error) { if (error.code !== "EADDRINUSE" && error.code !== "EACCES") throw error; }
  }
  if (!port) return tell("Small Lunch could not start, because other programs are using the places it needs. Restart the computer and try again.");
  if (process.argv.includes("--no-window")) return;

  open(port);
  if (!browser()) return;
  // The browser holds this file for as long as any of the game's windows is open.
  const held = join(profile, "lockfile");
  for (let tries = 0; tries < 60 && !existsSync(held); tries++) await wait(500);
  for (let gone = 0; gone < 3;) { await wait(1000); gone = existsSync(held) ? 0 : gone + 1; }
  await game.close();
  process.exit(0);
}

start().catch(async (error) => { await tell(`Small Lunch could not start. ${error.message}`); process.exit(1); });
