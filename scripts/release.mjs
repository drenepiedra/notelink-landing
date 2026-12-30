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
 *
 * With --android-only (just --apk and --apk-old), Android goes first and Windows
 * and Mac stay as they are. The next full release puts them together again.
 */
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, resolve } from "node:path";
import { parseArgs } from "node:util";

import { check, describe, FILES, root, shortVersion, sizeLabel, versionOf } from "./check-release.mjs";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    ...Object.fromEntries(["apk", "apk-old", "windows", "mac", "es", "en"].map((name) => [name, { type: "string" }])),
    "android-only": { type: "boolean" },
  },
});
const version = positionals[0];
const androidOnly = values["android-only"];

function fail(message) {
  console.error(message);
  process.exit(1);
}

if (!/^\d+\.\d+\.\d+$/.test(version || "")) fail("Missing version, such as 1.5.0");
for (const name of androidOnly ? ["apk", "apk-old"] : ["apk", "apk-old", "windows", "mac", "es", "en"]) {
  if (!values[name]) fail(`Missing --${name}: the three systems are always published together`);
}

const sources = { android: values.apk, androidOld: values["apk-old"] };
if (!androidOnly) Object.assign(sources, { windows: values.windows, mac: values.mac });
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
if (!androidOnly) {
  rmSync(zip, { force: true });
  execFileSync("zip", ["-q", "-j", zip, resolve(downloads, FILES.windows(version))]);
}

const feedPath = resolve(root, "version.json");
const feed = androidOnly
  ? { ...JSON.parse(readFileSync(feedPath, "utf8")), androidVersion: version }
  : { version, notes: { es: values.es, en: values.en } };
const current = Object.entries(FILES).map(([key, name]) => name(versionOf(key, feed)));
for (const name of readdirSync(downloads)) {
  if (name.startsWith("NoteLink-") && !current.includes(name)) rmSync(resolve(downloads, name));
}

const files = Object.fromEntries(Object.entries(FILES).map(([key, name]) => [key, describe(name(versionOf(key, feed)))]));
writeFileSync(feedPath, `${JSON.stringify({ ...feed, files }, null, 2)}\n`);

const page = resolve(root, "index.html");
let html = readFileSync(page, "utf8");
for (const [key, name] of Object.entries(FILES)) {
  const pattern = name("VERSION").replace(/\./g, "\\.").replace("VERSION", "\\d+\\.\\d+\\.\\d+");
  html = html.replace(new RegExp(`downloads/${pattern}"`, "g"), `${files[key].path}"`);
}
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
console.log(`NoteLink ${version} is ready on the page for ${androidOnly ? "Android" : "Android, Windows and Mac"}.`);
console.log("Still by hand: the news in blog.json and any text that names features (index.html, js/i18n.js).");
