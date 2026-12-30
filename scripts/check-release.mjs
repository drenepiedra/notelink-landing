#!/usr/bin/env node
/**
 * Checks that the page offers the same version for Android, Windows and Mac:
 * version.json, the files in downloads/ and the links in index.html must agree.
 * Android can go first: "androidVersion" in version.json then names its version
 * and "version", which the Windows and Mac apps read, stays on theirs.
 * Runs on every change to the page.
 */
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, realpathSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

export const FILES = {
  android: (version) => `NoteLink-${version}.apk`,
  androidOld: (version) => `NoteLink-${version}-android-32bits.apk`,
  windows: (version) => `NoteLink-${version}-windows.exe`,
  windowsZip: (version) => `NoteLink-${version}-windows.zip`,
  mac: (version) => `NoteLink-${version}-mac.dmg`,
};

/** The version of a file: Android has its own while it goes ahead of the others. */
export const versionOf = (key, { version, androidVersion }) => (key.startsWith("android") && androidVersion) || version;

export const shortVersion = (version) => version.replace(/\.0$/, "");
export const sizeLabel = (bytes) => `${Math.round(bytes / 1e6)} MB`;

export function describe(name) {
  const data = readFileSync(resolve(root, "downloads", name));
  return { path: `downloads/${name}`, size: data.length, sha256: createHash("sha256").update(data).digest("hex") };
}

export function check() {
  const problems = [];
  const feed = JSON.parse(readFileSync(resolve(root, "version.json"), "utf8"));
  const { notes, files } = feed;
  const html = readFileSync(resolve(root, "index.html"), "utf8");

  if (!notes?.es || !notes?.en) problems.push("version.json: missing notes in es or en");

  for (const [key, name] of Object.entries(FILES)) {
    const file = name(versionOf(key, feed));
    if (!existsSync(resolve(root, "downloads", file))) {
      problems.push(`downloads/${file} is missing`);
      continue;
    }
    const real = describe(file);
    for (const field of ["path", "size", "sha256"]) {
      if (files[key]?.[field] !== real[field]) problems.push(`version.json: wrong ${field} for ${key}`);
    }
    if (![`href="${real.path}"`, `value="${real.path}"`].some((link) => html.includes(link))) problems.push(`index.html does not link to ${real.path}`);
  }

  for (const key of ["android", "androidOld"]) {
    if (!files[key]) continue;
    if (!html.includes(`value="${files[key].path}" data-size="${sizeLabel(files[key].size)}"`)) {
      problems.push(`index.html: the phone selector is wrong for ${key}`);
    }
  }

  const expected = Object.entries(FILES).map(([key, name]) => name(versionOf(key, feed)));
  for (const name of readdirSync(resolve(root, "downloads"))) {
    if (name.startsWith("NoteLink-") && !expected.includes(name)) problems.push(`downloads/${name} is another version`);
  }
  for (const [, linked] of html.matchAll(/downloads\/(NoteLink-\d[^"]*)"/g)) {
    if (!expected.includes(linked)) problems.push(`index.html links to ${linked}`);
  }
  for (const system of ["android", "windows", "mac"]) {
    const card = html.match(new RegExp(`<article class="dl" data-system="${system}">[\\s\\S]*?</article>`))?.[0] || "";
    const shown = card.match(/data-t="d_version">[^<]*<\/span> ([\d.]+)/)?.[1];
    if (shown !== shortVersion(versionOf(system, feed))) problems.push(`index.html shows version ${shown} for ${system}`);
  }
  return problems;
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const problems = check();
  if (problems.length) {
    console.error(problems.join("\n"));
    process.exit(1);
  }
  const { version, androidVersion } = JSON.parse(readFileSync(resolve(root, "version.json"), "utf8"));
  console.log(androidVersion ? `Android is on ${androidVersion}, Windows and Mac on ${version}.` : "Android, Windows and Mac are on the same version.");
}
