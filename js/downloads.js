/**
 * Points the main button at the installer for the visitor's system and marks
 * it in the downloads list. Every other link is plain HTML.
 */

import { onLangChange, t } from "./i18n.js";

function detectSystem() {
  const ua = navigator.userAgent;

  if (/android/i.test(ua)) return "android";
  if (/iphone|ipad|ipod/i.test(ua)) return null;
  if (/windows/i.test(ua)) return "windows";
  /* iPadOS introduces itself as a Mac, but has a touch screen. */
  if (/macintosh/i.test(ua) && navigator.maxTouchPoints < 2) return "mac";
  return null;
}

export function initDownloads() {
  const system = detectSystem();
  const main = document.querySelector("[data-main-download]");
  if (!system || !main) return;

  const item = document.querySelector(`[data-system="${system}"]`);
  const link = item && item.querySelector("a[download]");
  if (!link) return;

  main.href = link.getAttribute("href");
  main.setAttribute("download", "");
  item.classList.add("is-yours");

  const label = main.querySelector("[data-t]");
  const update = () => {
    label.textContent = t("dl_" + system);
  };

  label.removeAttribute("data-t");
  onLangChange(update);
  update();
}
