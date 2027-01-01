/**
 * Points the main button at the installer for the visitor's system (Google Play
 * on Android) and marks it in the downloads list. The Android card also picks
 * the .apk for the phone's processor. Every other link is plain HTML.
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

/**
 * "old" for a 32-bit phone, "new" for a 64-bit one, null when the browser does
 * not say. Chrome leaves the architecture empty on Android, but the platform
 * names the processor: "Linux armv7l" or "Linux aarch64". "armv8l" is a 64-bit
 * processor with a 32-bit browser, which does not settle it.
 */
function detectPhone() {
  const platform = navigator.platform || "";
  if (/armv[5-7]/i.test(platform)) return "old";
  if (/aarch64|arm64/i.test(platform)) return "new";
  return null;
}

/** The selector of the Android card: which of the two files it downloads. */
function initPhones(isAndroid) {
  const card = document.querySelector('[data-system="android"]');
  const select = card && card.querySelector("select");
  if (!select) return;

  const link = card.querySelector("a[download]");
  const size = card.querySelector(".dl-meta .m");
  const best = card.querySelector(".dl-best");
  const hint = card.querySelector("#arch-hint");
  const phone = isAndroid ? detectPhone() : null;

  select.selectedIndex = phone === "old" ? 1 : 0;
  hint.removeAttribute("data-t");

  const update = () => {
    const old = select.selectedIndex === 1;
    link.href = select.value;
    size.textContent = `.apk · ${select.selectedOptions[0].dataset.size}`;
    best.hidden = old;
    hint.textContent = t(phone === (old ? "old" : "new") ? "d_arch_yours" : old ? "d_arch_32_hint" : "d_arch_64_hint");
  };

  select.addEventListener("change", update);
  onLangChange(update);
  update();
}

export function initDownloads() {
  const system = detectSystem();
  const main = document.querySelector("[data-main-download]");
  initPhones(system === "android");
  if (!system || !main) return;

  const item = document.querySelector(`[data-system="${system}"]`);
  const link = item && item.querySelector(system === "android" ? ".play-badge" : "a[download]");
  if (!link) return;

  main.href = link.getAttribute("href");
  if (system === "android") {
    main.target = "_blank";
    main.rel = "noopener";
  } else {
    main.setAttribute("download", "");
  }
  item.classList.add("is-yours");

  const label = main.querySelector("[data-t]");
  const update = () => {
    label.textContent = t("dl_" + system);
  };

  label.removeAttribute("data-t");
  onLangChange(update);
  update();
}
