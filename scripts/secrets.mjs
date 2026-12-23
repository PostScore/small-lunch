#!/usr/bin/env node
// Secret scanner. Standalone on purpose: projects copy this one file so CI can run it.
//   node secrets.mjs [folder]     scan a project (files git would commit, or every file if not a repo)
// Exit 0 = nothing found, 1 = possible secrets found, 2 = could not scan.
// Add "crew:allow-secret" to a line to accept it deliberately.
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { basename, join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const RULES = [
  ["Private key", /-----BEGIN (?:[A-Z]+ )*PRIVATE KEY-----/g],
  ["AWS access key", /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/g],
  ["Google API key", /\bAIza[\w-]{35}(?![\w-])/g],
  ["Anthropic key", /\bsk-ant-[\w-]{20,}/g],
  ["OpenAI key", /\bsk-(?:proj-|svcacct-)[\w-]{20,}|\bsk-[A-Za-z0-9]{48}\b/g],
  ["Stripe or Clerk secret key", /\b(?:sk|rk)_(?:live|test)_[A-Za-z0-9]{16,}/g],
  ["Webhook signing secret", /\bwhsec_[A-Za-z0-9+/=]{20,}/g],
  ["GitHub token", /\bgh[pousr]_[A-Za-z0-9]{36,}\b|\bgithub_pat_\w{50,}/g],
  ["Slack token", /\bxox[abprs]-[A-Za-z0-9-]{20,}/g],
  ["Supabase secret key", /\bsb_secret_[\w-]{20,}/g],
  ["Discord webhook", /discord(?:app)?\.com\/api\/webhooks\/\d{15,}\/[\w-]{40,}/g],
  ["Discord bot token", /\b[MNO][A-Za-z\d_-]{23,27}\.[\w-]{6}\.[\w-]{27,}/g],
  ["Password in a connection string", /\b(?:postgres(?:ql)?|mysql|mongodb(?:\+srv)?|redis|rediss|amqps?):\/\/[^\s:/@"'`]+:([^\s@"'`]{6,})@/g],
];
const JWT = /\beyJ[\w-]{10,}\.(eyJ[\w-]{10,})\.[\w-]{10,}/g;
// KEY = "value" style assignments with a secret-sounding name.
const ASSIGNED =
  /\b[\w-]{0,60}(?:secret|password|passwd|token|(?:api|secret|private|access|service[_-]?role|signing|encryption)[_-]?key)["']?\s*(?::\s*string\s*)?(?::=|=>|[:=])\s*["'`]([^"'`\s]{16,})["'`]/gi;

const PLACEHOLDER =
  /your[_-]|example|placeholder|changeme|change[_-]me|replace[_-]?(?:me|this)|dummy|redacted|x{6,}|\*{4,}|\.{3}|<[^>]+>|\$\{|\{\{|process\.env|os\.environ/i;

function entropy(text) {
  const counts = {};
  for (const c of text) counts[c] = (counts[c] ?? 0) + 1;
  return -Object.values(counts).reduce((sum, n) => sum + (n / text.length) * Math.log2(n / text.length), 0);
}

function isServiceRoleJwt(payload) {
  try {
    return JSON.parse(Buffer.from(payload, "base64url").toString("utf8")).role === "service_role";
  } catch {
    return false;
  }
}

/** Returns [{ rule, line, preview }]. The preview never contains the full value. */
export function scanText(text) {
  const found = [];
  const lines = text.split(/\r?\n/);
  lines.forEach((line, index) => {
    if (line.includes("crew:allow-secret")) return;
    const seen = [];
    const add = (rule, value) => {
      if (PLACEHOLDER.test(value) || seen.some((v) => v.includes(value) || value.includes(v))) return;
      seen.push(value);
      found.push({ rule, line: index + 1, preview: `${value.slice(0, 4)}… (${value.length} characters)` });
    };
    for (const [rule, pattern] of RULES) {
      for (const match of line.matchAll(pattern)) add(rule, match[1] ?? match[0]);
    }
    for (const match of line.matchAll(JWT)) {
      if (isServiceRoleJwt(match[1])) add("Supabase service role key", match[0]);
    }
    for (const match of line.matchAll(ASSIGNED)) {
      const value = match[1];
      // Real keys mix letters and digits and look random; paths, URLs and words do not.
      if (/\d/.test(value) && /[a-z]/i.test(value) && !/^(?:https?:|\/|\.|0x[\da-f]{40}$)/i.test(value) && entropy(value) >= 3.5) {
        add("Hardcoded credential", value);
      }
    }
  });
  return found;
}

/** Real env files are where secrets belong, as long as git never sees them. */
export function isEnvFile(path) {
  const name = basename(path);
  return /^\.(?:env|dev\.vars)(?:\.|$)/.test(name) && !/\.(?:example|sample|template)$/.test(name);
}

const SKIP_DIRS = new Set([
  "node_modules", ".git", ".next", ".expo", ".vercel", ".turbo", ".venv", "venv", "__pycache__",
  "dist", "build", "out", "coverage", "site-packages",
]);
const SKIP_FILES = /(?:^|[\\/])(?:package-lock\.json|pnpm-lock\.yaml|yarn\.lock|bun\.lockb?)$|\.(?:png|jpe?g|gif|webp|avif|ico|pdf|zip|gz|7z|exe|dll|mp[34]|mov|wav|woff2?|ttf|otf|xlsx?|docx?|pptx?|db|sqlite|apk|aab|map)$/i;
export const MAX_BYTES = 5_000_000;
export const skipFile = (path) => SKIP_FILES.test(path);

/** File bytes to text, including the UTF-16 that Windows PowerShell writes. Null if binary. */
export function decode(data) {
  if (data[0] === 0xff && data[1] === 0xfe) return data.toString("utf16le", 2);
  if (data[0] === 0xfe && data[1] === 0xff) return Buffer.from(data.subarray(2, data.length - (data.length % 2))).swap16().toString("utf16le");
  const text = data.toString("utf8").replace(/^\uFEFF/, "");
  return text.includes("\0") ? null : text;
}

function walk(dir, files = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) walk(path, files);
    } else if (entry.isFile()) files.push(path);
  }
  return files;
}

/** Scans a folder. Returns { findings: [{ file, rule, line, preview }], scanned, skipped }. */
export function scanFolder(root) {
  let files;
  let inGit = false;
  try {
    const out = execFileSync("git", ["-C", root, "ls-files", "-coz", "--exclude-standard"], {
      encoding: "utf8", maxBuffer: 64_000_000, stdio: ["ignore", "pipe", "ignore"],
    });
    files = out.split("\0").filter(Boolean).map((f) => join(root, f));
    // No files at all means a parent repo ignores this folder, so look at everything instead.
    inGit = files.length > 0;
    if (!inGit) files = walk(root);
  } catch {
    files = walk(root);
  }
  const findings = [];
  const skipped = [];
  let scanned = 0;
  for (const path of new Set(files)) {
    const file = relative(root, path).replaceAll("\\", "/");
    if (!existsSync(path) || SKIP_FILES.test(path)) continue;
    if (isEnvFile(path)) {
      // In a repo, reaching this point means git is tracking it or would add it.
      if (inGit) findings.push({ file, rule: "Env file not ignored by git", line: 1, preview: "add it to .gitignore" });
      continue;
    }
    const info = statSync(path);
    if (info.isDirectory()) {
      // Git lists a repo inside this one as a single folder.
      const inner = scanFolder(path);
      const prefix = `${file.replace(/\/$/, "")}/`;
      findings.push(...inner.findings.map((f) => ({ ...f, file: prefix + f.file })));
      skipped.push(...inner.skipped.map((f) => prefix + f));
      scanned += inner.scanned;
      continue;
    }
    if (!info.isFile()) continue;
    if (info.size > MAX_BYTES) {
      skipped.push(file);
      continue;
    }
    const text = decode(readFileSync(path));
    if (text === null) continue;
    scanned++;
    for (const hit of scanText(text)) findings.push({ file, ...hit });
  }
  return { findings, scanned, skipped };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const root = resolve(process.argv[2] ?? ".");
  try {
    const { findings, scanned, skipped } = scanFolder(root);
    for (const f of findings) console.log(`${f.file}:${f.line}  ${f.rule}  ${f.preview}`);
    if (skipped.length) console.log(`Not scanned (over 5 MB): ${skipped.join(", ")}`);
    console.log(findings.length ? `${findings.length} possible secret(s) found.` : `No secrets found in ${scanned} files.`);
    process.exitCode = findings.length ? 1 : 0;
  } catch (error) {
    console.error(`Could not scan ${root}: ${error.message}`);
    process.exitCode = 2;
  }
}
