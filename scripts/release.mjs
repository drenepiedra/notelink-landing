#!/usr/bin/env node
/**
 * Puts a new version on the page, always for the three systems at once:
 * copies the installers to downloads/, removes the previous ones, and updates
 * version.json (what the Windows and Mac apps read) and the links in index.html.
 *
 *   node scripts/release.mjs 1.5.0 \
 *     --apk NoteLink-1.5.0.apk \
 *     --apk-old NoteLink-1.5.0-android-32bits.apk \
 *     --windows NoteLink-1.5.0-windows.exe \
 *     --mac NoteLink-1.5.0-mac.dmg \
 *     --es "Qué trae, en una o dos frases." --en "What is new, in a sentence or two."
 *
 * The texts are shown in the update notice of the app. Needs the `zip` command.
 */
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, resolve } from "node:path";
import { parseArgs } from "node:util";

import { check, describe, FILES, root, shortVersion, sizeLabel } from "./check-release.mjs";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: Object.fromEntries(["apk", "apk-old", "windows", "mac", "es", "en"].map((name) => [name, { type: "string" }])),
});
const version = positionals[0];

function fail(message) {
  console.error(message);
  process.exit(1);
}

if (!/^\d+\.\d+\.\d+$/.test(version || "")) fail("Missing version, such as 1.5.0");
for (const name of ["apk", "apk-old", "windows", "mac", "es", "en"]) {
  if (!values[name]) fail(`Missing --${name}: the three systems are always published together`);
}

const sources = { android: values.apk, androidOld: values["apk-old"], windows: values.windows, mac: values.mac };
for (const [system, source] of Object.entries(sources)) {
  if (!existsSync(source)) fail(`${source} does not exist`);
  const expected = FILES[system](version);
  if (basename(source) !== expected) fail(`${source} should be called ${expected}`);
}

const downloads = resolve(root, "downloads");
for (const [system, source] of Object.entries(sources)) {
  const target = resolve(downloads, FILES[system](version));
  if (resolve(source) !== target) copyFileSync(source, target);
}

/* The same Windows installer, for browsers that block .exe files. */
const zip = resolve(downloads, FILES.windowsZip(version));
rmSync(zip, { force: true });
execFileSync("zip", ["-q", "-j", zip, resolve(downloads, FILES.windows(version))]);

const current = Object.values(FILES).map((name) => name(version));
for (const name of readdirSync(downloads)) {
  if (name.startsWith("NoteLink-") && !current.includes(name)) rmSync(resolve(downloads, name));
}

const files = Object.fromEntries(Object.keys(FILES).map((key) => [key, describe(FILES[key](version))]));
writeFileSync(
  resolve(root, "version.json"),
  `${JSON.stringify({ version, notes: { es: values.es, en: values.en }, files }, null, 2)}\n`
);

const page = resolve(root, "index.html");
let html = readFileSync(page, "utf8").replace(/downloads\/NoteLink-\d+\.\d+\.\d+/g, `downloads/NoteLink-${version}`);
for (const system of Object.keys(sources)) {
  html = html.replace(new RegExp(`<article class="dl" data-system="${system}">[\\s\\S]*?</article>`), (card) =>
    card
      .replace(/(data-t="d_version">[^<]*<\/span>) [\d.]+/, `$1 ${shortVersion(version)}`)
      .replace(/(<span class="m">\.\w+ · )\d+ MB/, `$1${sizeLabel(files[system].size)}`)
  );
}
for (const key of ["android", "androidOld"]) {
  html = html.replace(
    new RegExp(`(value="${files[key].path}" data-size=")[^"]*`),
    (_, start) => start + sizeLabel(files[key].size)
  );
}
writeFileSync(page, html);

const problems = check();
if (problems.length) fail(problems.join("\n"));
console.log(`NoteLink ${version} is ready on the page for Android, Windows and Mac.`);
console.log("Still by hand: the news in blog.json and any text that names features (index.html, js/i18n.js).");
