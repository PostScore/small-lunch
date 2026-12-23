// Makes dist/Small Lunch.exe: the game, its server and Node.js in one Windows file.
//   npm run exe
// It is not signed, so Windows warns about an unknown publisher the first time someone opens it.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { Data, NtExecutable, NtExecutableResource, Resource } from "resedit";

if (process.platform !== "win32") throw new Error("Run this on Windows: it builds from this computer's copy of Node.js.");
const root = fileURLToPath(new URL("..", import.meta.url));
const out = join(root, "dist"), work = join(out, "work"), exe = join(out, "Small Lunch.exe");
const { version } = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
mkdirSync(work, { recursive: true });

// The pages: the same files the server is willing to show, and nothing else.
const list = (folder, pattern) => readdirSync(join(root, folder)).filter((name) => pattern.test(name)).map((name) => folder + name);
const pages = [...list("", /^[a-z0-9][a-z0-9_-]*\.(?:html|js|css|svg|webp)$/), ...list("fonts/", /\.woff2$/), ...list("vendor/", /\.js$/)];

await build({ absWorkingDir: root, entryPoints: ["tools/app.mjs"], outfile: join(work, "app.cjs"), bundle: true, platform: "node", format: "cjs", target: "node24", define: { "import.meta.url": "undefined" }, logLevel: "warning" });
writeFileSync(join(work, "sea.json"), JSON.stringify({
  // Short names, because these are kept inside the exe and would show where it was built.
  main: "app.cjs", output: "app.blob", disableExperimentalSEAWarning: true,
  assets: Object.fromEntries(pages.map((name) => [name, join(root, name)])),
}));
execFileSync(process.execPath, ["--experimental-sea-config", "sea.json"], { cwd: work, stdio: "inherit" });

// Node's own signature no longer fits once the file is changed, so it is left off.
const app = NtExecutable.from(readFileSync(process.execPath), { ignoreCert: true });
const resources = NtExecutableResource.from(app);
const icon = Data.IconFile.from(readFileSync(join(root, "tools/icon.ico")));
Resource.IconGroupEntry.replaceIconsForResource(resources.entries, Resource.IconGroupEntry.fromEntries(resources.entries)[0]?.id ?? 1, 1033, icon.icons.map((i) => i.data));
const [about] = Resource.VersionInfo.fromEntries(resources.entries);
const [major, minor, patch] = version.split(".").map(Number);
about.setFileVersion(major, minor, patch, 0, 1033);
about.setProductVersion(major, minor, patch, 0, 1033);
for (const language of about.getAllLanguagesForStringValues()) {
  about.setStringValues(language, { ProductName: "Small Lunch", FileDescription: "Small Lunch", CompanyName: "Small Lunch", InternalName: "Small Lunch", OriginalFilename: "Small Lunch.exe", LegalCopyright: "Includes Node.js and other open source software. See Licenses.txt." });
}
about.outputToResourceEntries(resources.entries);
// Where Node.js looks for a program packed inside it.
resources.entries.push({ type: 10, id: "NODE_SEA_BLOB", lang: 1033, codepage: 0, bin: new Uint8Array(readFileSync(join(work, "app.blob"))).buffer });
resources.outputResource(app);
app.newHeader.optionalHeader.subsystem = 2; // a window program, so no black console appears
const file = Buffer.from(app.generate());
const fuse = "NODE_SEA_FUSE_fce680ab2cc467b6e072b8b5df1996b2:", at = file.indexOf(fuse);
if (at < 0 || file.indexOf(fuse, at + 1) >= 0) throw new Error("This version of Node.js cannot be packed this way.");
file[at + fuse.length] = "1".charCodeAt(0);
// Windows keeps hold of the old file for a moment after the app closes, and for as long as it is open.
const fresh = `${exe}.new`;
writeFileSync(fresh, file);
for (let tries = 0; ; tries++) {
  try { renameSync(fresh, exe); break; } catch (error) {
    if (!["EBUSY", "EPERM", "EACCES"].includes(error.code)) throw error;
    if (tries === 20) { rmSync(fresh, { force: true }); throw new Error("Small Lunch is open. Close it and run this again.", { cause: error }); }
    await new Promise((done) => setTimeout(done, 500));
  }
}

const nodeLicense = [join(dirname(process.execPath), "LICENSE"), join(root, "tools/node-LICENSE.txt")].find(existsSync);
if (!nodeLicense) throw new Error("Node.js's license is missing. Save it as tools/node-LICENSE.txt.");
const licenses = [["Node.js", nodeLicense], ["kjv (Bible text as data)", join(root, "node_modules/kjv/LICENSE")], ...readdirSync(join(root, "fonts")).filter((n) => /license/i.test(n)).map((n) => [n.replace(/-?license.*$/i, ""), join(root, "fonts", n)]), ...readdirSync(join(root, "vendor")).filter((n) => /license/i.test(n)).map((n) => ["qrcode-generator", join(root, "vendor", n)])];
writeFileSync(join(out, "Licenses.txt"), `Small Lunch includes this open source software.\r\nBible verses are from the King James Version of 1769.\r\n\r\n${licenses.map(([name, path]) => `===== ${name} =====\r\n\r\n${readFileSync(path, "utf8").trim()}`).join("\r\n\r\n")}\r\n`);
rmSync(work, { recursive: true, force: true });
console.log(`Made ${exe} (${Math.round(file.length / 1048576)} MB) with ${pages.length} files inside.`);
