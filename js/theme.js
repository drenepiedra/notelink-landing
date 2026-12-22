/**
 * Theme switching. The page wears the same four themes as the app; the header
 * button jumps between light and dark, the swatches pick one directly.
 */

import { onLangChange, t } from "./i18n.js";

const THEMES = ["lila", "noche", "ambar", "clasico"];
const DARK = "noche";

function currentTheme() {
  const theme = document.documentElement.getAttribute("data-theme");
  return THEMES.includes(theme) ? theme : THEMES[0];
}

function storedTheme() {
  try {
    return localStorage.getItem("theme");
  } catch (error) {
    return null;
  }
}

function sync() {
  const theme = currentTheme();

  const button = document.querySelector("[data-theme-btn]");
  if (button) button.setAttribute("aria-label", t(theme === DARK ? "themeL" : "themeD"));

  document.querySelectorAll("[data-set-theme]").forEach((swatch) => {
    swatch.setAttribute("aria-pressed", String(swatch.dataset.setTheme === theme));
  });

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute(
      "content",
      getComputedStyle(document.documentElement).getPropertyValue("--bg").trim()
    );
  }
}

function setTheme(theme, persist) {
  document.documentElement.setAttribute("data-theme", theme);

  if (persist) {
    try {
      localStorage.setItem("theme", theme);
    } catch (error) {
      /* ignore unavailable storage */
    }
  }

  sync();
}

export function initTheme() {
  let lastLight = currentTheme() === DARK ? THEMES[0] : currentTheme();

  document.addEventListener("click", (event) => {
    const swatch = event.target.closest("[data-set-theme]");
    if (swatch) {
      const theme = swatch.dataset.setTheme;
      if (theme !== DARK) lastLight = theme;
      setTheme(theme, true);
      return;
    }

    if (event.target.closest("[data-theme-btn]")) {
      setTheme(currentTheme() === DARK ? lastLight : DARK, true);
    }
  });

  const media = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");
  if (media && media.addEventListener) {
    media.addEventListener("change", (event) => {
      if (!storedTheme()) setTheme(event.matches ? DARK : THEMES[0], false);
    });
  }

  onLangChange(sync);
  sync();
}
