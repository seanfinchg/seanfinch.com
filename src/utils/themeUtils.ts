import type { Theme } from "../contexts/themeContext";

export const getThemeClasses = (theme: Theme): string => {
  return theme === "light" ? "text-ultra-dark-mode" : "text-light-mode";
};

export const getUltraThemeClasses = (theme: Theme): string => {
  return theme === "light"
    ? "bg-ultra-light-mode text-ultra-dark-mode"
    : "bg-ultra-dark-mode text-light-mode";
};
