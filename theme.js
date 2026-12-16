(() => {
  const root = document.documentElement;
  const storageKey = "theme";

  function getPreferredTheme() {
    const saved = localStorage.getItem(storageKey);

    if (saved === "light" || saved === "dark") {
      return saved;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function updateToggle(theme) {
    const toggle = document.querySelector(".theme-toggle");
    if (!toggle) {
      return;
    }

    const isDark = theme === "dark";
    const label = toggle.querySelector(".theme-toggle__label");

    toggle.setAttribute("aria-pressed", String(isDark));
    toggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode",
    );

    if (label) {
      label.textContent = isDark ? "Light" : "Dark";
    }
  }

  function applyTheme(theme, persist = false) {
    root.dataset.theme = theme;

    if (persist) {
      localStorage.setItem(storageKey, theme);
    }

    updateToggle(theme);
  }

  applyTheme(getPreferredTheme());

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".theme-toggle");
    if (!toggle) {
      return;
    }

    updateToggle(root.dataset.theme);

    toggle.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next, true);
    });
  });
})();
