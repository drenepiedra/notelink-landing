#!/usr/bin/env node
/**
 * Checks that the page offers the same version for Android, Windows and Mac:
 * version.json, the files in downloads/ and the links in index.html must agree.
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

export const shortVersion = (version) => version.replace(/\.0$/, "");
export const sizeLabel = (bytes) => `${Math.round(bytes / 1e6)} MB`;

export function describe(name) {
  const data = readFileSync(resolve(root, "downloads", name));
  return { path: `downloads/${name}`, size: data.length, sha256: createHash("sha256").update(data).digest("hex") };
}

export function check() {
  const problems = [];
  const { version, notes, files } = JSON.parse(readFileSync(resolve(root, "version.json"), "utf8"));
  const html = readFileSync(resolve(root, "index.html"), "utf8");

  if (!notes?.es || !notes?.en) problems.push("version.json: missing notes in es or en");

  for (const [key, name] of Object.entries(FILES)) {
    const file = name(version);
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

  const expected = Object.values(FILES).map((name) => name(version));
  for (const name of readdirSync(resolve(root, "downloads"))) {
    if (name.startsWith("NoteLink-") && !expected.includes(name)) problems.push(`downloads/${name} is another version`);
  }
  for (const [, other] of html.matchAll(/downloads\/NoteLink-(\d+\.\d+\.\d+)/g)) {
    if (other !== version) problems.push(`index.html links to ${other}`);
  }
  const shown = [...html.matchAll(/data-t="d_version">[^<]*<\/span> ([\d.]+)/g)].map((match) => match[1]);
  if (shown.length !== 3 || shown.some((text) => text !== shortVersion(version))) {
    problems.push(`index.html shows versions ${shown.join(", ")}`);
  }
  return problems;
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const problems = check();
  if (problems.length) {
    console.error(problems.join("\n"));
    process.exit(1);
  }
  console.log("Android, Windows and Mac are on the same version.");
}
