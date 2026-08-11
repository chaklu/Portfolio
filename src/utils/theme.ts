export type Theme = "dark" | "light";

const THEME_KEY = "ch-portfolio-theme";

export const getTheme = (): Theme => {
  if (typeof window === "undefined") return "dark";
  const stored = window.localStorage.getItem(THEME_KEY);
  return stored === "light" ? "light" : "dark";
};

export const setTheme = (theme: Theme) => {
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  if (typeof document !== "undefined" && document.body) {
    document.body.style.backgroundColor = theme === "light" ? "#f5f7fb" : "#0a0e17";
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", theme === "light" ? "#f5f7fb" : "#0a0e17");
  }
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* storage unavailable */
  }
};

export const toggleTheme = (): Theme => {
  const next: Theme = getTheme() === "dark" ? "light" : "dark";
  setTheme(next);
  return next;
};

export const initTheme = () => setTheme(getTheme());