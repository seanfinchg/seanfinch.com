import type { Theme } from "../contexts/themeContext";

// Page background, set once in Layout. Page wrappers only set text colour, so it shows through.
export const getThemeBgClasses = (theme: Theme): string => {
  return theme === "light"
    ? "bg-gradient-to-br from-white via-sky-50/60 to-violet-50/30"
    : "bg-gradient-to-br from-[#0d1117] via-[#0f1829] to-[#0d1117]";
};

export const getThemeClasses = (theme: Theme): string => {
  return theme === "light" ? "text-ultra-dark-mode" : "text-light-mode";
};

export const getUltraThemeClasses = (theme: Theme): string => {
  return theme === "light"
    ? "bg-ultra-light-mode text-ultra-dark-mode"
    : "bg-ultra-dark-mode text-light-mode";
};

export const getCardClasses = (theme: Theme): string => {
  return theme === "light"
    ? "border-dark-mode text-dark-mode bg-light-mode"
    : "border-light-mode text-light-mode bg-dark-mode";
};

export const getFeaturedCardClasses = (theme: Theme): string => {
  return theme === "light"
    ? "border-blue-500 bg-blue-50 text-dark-mode"
    : "border-blue-400 bg-blue-900/20 text-light-mode";
};

export const getFeaturedProjectCardClasses = (theme: Theme): string => {
  return theme === "light"
    ? "border-green-700 bg-green-100 text-dark-mode"
    : "border-green-700 bg-green-950/40 text-light-mode";
};
