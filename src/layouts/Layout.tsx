import type React from "react";
import { Suspense } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useTheme } from "../contexts/themeContext";

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { theme, setTheme } = useTheme();
  const location = useLocation();
  const hideFooter = location.pathname === "/projects/homelab";

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      {/* Lazy pages suspend here, outside the keyed wrapper, so a page mounts
          with its content and the page-in animation plays on the real page.
          The empty fallback holds the footer down without a spinner flash. */}
      <main className="flex-1">
        <Suspense fallback={<div className="min-h-screen" />}>
          <div key={location.pathname} className="animate-page-in">
            {children}
          </div>
        </Suspense>
      </main>
      {!hideFooter && <Footer />}

      <aside aria-label="Theme">
        <button
          type="button"
          className="theme-button"
          onClick={() => {
            setTheme(theme === "light" ? "dark" : "light");
          }}
        >
          {theme === "light" ? "dark mode" : "light mode"}
        </button>
      </aside>
    </div>
  );
};

export default Layout;
