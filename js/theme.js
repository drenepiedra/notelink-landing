/**
 * Theme switching. The header button turns the page light or dark; the swatches
 * dress the live note in one of the four themes of the app.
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

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute(
      "content",
      getComputedStyle(document.documentElement).getPropertyValue("--page").trim()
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
  const light = currentTheme() === DARK ? THEMES[0] : currentTheme();

  document.addEventListener("click", (event) => {
    if (event.target.closest("[data-theme-btn]")) {
      setTheme(currentTheme() === DARK ? light : DARK, true);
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
  initNoteTheme();
}

function initNoteTheme() {
  const note = document.querySelector("[data-note-theme]");
  const swatches = document.querySelectorAll("[data-set-theme]");
  if (!note) return;

  const wear = (theme) => {
    note.setAttribute("data-theme", theme);
    swatches.forEach((swatch) => {
      swatch.setAttribute("aria-pressed", String(swatch.dataset.setTheme === theme));
    });
  };

  swatches.forEach((swatch) => {
    swatch.addEventListener("click", () => wear(swatch.dataset.setTheme));
  });
  wear(note.dataset.theme);
}
