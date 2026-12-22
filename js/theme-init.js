/**
 * Applies the saved (or system) theme before the page is painted so there is
 * no flash of the wrong colours. The four themes are the ones in the app.
 */
(function initThemeEarly() {
  var THEMES = ["lila", "noche", "ambar", "clasico"];
  var theme;

  try {
    theme = localStorage.getItem("theme");
  } catch (error) {
    /* localStorage can be unavailable in private contexts */
  }

  /* Values saved by the previous version of the page. */
  if (theme === "light") theme = "lila";
  if (theme === "dark") theme = "noche";

  if (THEMES.indexOf(theme) === -1) {
    theme =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "noche"
        : "lila";
  }

  document.documentElement.setAttribute("data-theme", theme);
})();
