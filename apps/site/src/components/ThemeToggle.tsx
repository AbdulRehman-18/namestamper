"use client";

import { useSyncExternalStore } from "react";

import { darkPreference, themeKey } from "@/app/theme";

function subscribe(onChange: () => void) {
  const root = document.documentElement;
  const media = window.matchMedia(darkPreference);
  const observer = new MutationObserver(onChange);
  observer.observe(root, { attributeFilter: ["data-theme"] });

  function followSystem() {
    try {
      const saved = localStorage.getItem(themeKey);
      if (saved === "light" || saved === "dark") return;
    } catch {}
    if (!root.hasAttribute("data-theme-override")) {
      root.dataset.theme = media.matches ? "dark" : "light";
    }
  }

  media.addEventListener("change", followSystem);
  followSystem();
  return () => {
    observer.disconnect();
    media.removeEventListener("change", followSystem);
  };
}

function isDark() {
  return document.documentElement.dataset.theme === "dark";
}

function getServerSnapshot() {
  return false;
}

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, isDark, getServerSnapshot);

  function toggleTheme() {
    const root = document.documentElement;
    const theme = isDark() ? "light" : "dark";
    root.dataset.theme = theme;
    root.setAttribute("data-theme-override", "");
    try {
      localStorage.setItem(themeKey, theme);
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Dark mode"
      aria-pressed={dark}
      title={dark ? "Switch to light theme" : "Switch to dark theme"}
      className="chrome-light inline-grid size-10 shrink-0 cursor-pointer place-items-center text-[var(--ink-soft)] transition-colors hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stamp)]"
    >
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path className="theme-moon" d="M20.7 15.3A9 9 0 0 1 8.7 3.3a9 9 0 1 0 12 12Z" />
        <g className="theme-sun">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4" />
        </g>
      </svg>
    </button>
  );
}
