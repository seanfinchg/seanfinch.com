import type React from "react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../contexts/themeContext";

const STORAGE_KEY = "shortcuts";

// Single keys, like the front panel of a rack. They can be switched off from
// the legend (WCAG 2.1.4), and they never fire while typing or with a modifier.
const GO: Record<string, string> = {
  h: "/",
  p: "/projects",
  c: "/client-work",
  e: "/experience",
};

const isTyping = (el: EventTarget | null): boolean =>
  el instanceof HTMLElement &&
  (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName));

/** The key legend in the footer, and the keys themselves. */
export const Shortcuts: React.FC = () => {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const [on, setOn] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) !== "off";
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!on) return;
    const onKey = (e: KeyboardEvent): void => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || isTyping(e.target)) return;
      const to = GO[e.key];
      if (to) {
        void navigate(to);
      } else if (e.key === "t") {
        setTheme(theme === "dark" ? "light" : "dark");
      } else {
        return;
      }
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [on, navigate, theme, setTheme]);

  const toggle = (): void => {
    setOn(!on);
    try {
      localStorage.setItem(STORAGE_KEY, on ? "off" : "on");
    } catch {
      // Storage blocked: the switch still works for this visit.
    }
  };

  return (
    <p className="keys">
      {on && (
        <span>
          <kbd>h</kbd> home <kbd>p</kbd> projects <kbd>c</kbd> clients <kbd>e</kbd> experience{" "}
          <kbd>t</kbd> lights <kbd>↑</kbd>
          <kbd>↓</kbd> rack
        </span>
      )}
      <button type="button" className="keys-switch" aria-pressed={on} onClick={toggle}>
        keys {on ? "on" : "off"}
      </button>
    </p>
  );
};
