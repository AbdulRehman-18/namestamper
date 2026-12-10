export const themeKey = "namestamper-theme";
export const darkPreference = "(prefers-color-scheme: dark)";

export const initializeTheme = `
  (() => {
    let saved;
    try { saved = localStorage.getItem(${JSON.stringify(themeKey)}); } catch {}
    document.documentElement.dataset.theme = saved === "light" || saved === "dark"
      ? saved
      : matchMedia(${JSON.stringify(darkPreference)}).matches ? "dark" : "light";
  })();
`;
