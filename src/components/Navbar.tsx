import type React from "react";
import { useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { photos, PHOTOS_PER_PAGE, photoThumb } from "../data/photos";
import { canPrefetch } from "../utils/idle";
import { useTheme } from "../contexts/themeContext";

const links = [
  { to: "/", text: "home" },
  { to: "/projects", text: "projects" },
  { to: "/client-work", text: "client work" },
  { to: "/experience", text: "experience" },
  { to: "/photography", text: "photography" },
  { to: "/contact", text: "contact" },
  { to: "/about", text: "about" },
];

// The lights switch: a rocker in the header that flips between the graphite
// and paper themes.
const LightsSwitch: React.FC = () => {
  const { theme, setTheme } = useTheme();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={theme === "dark"}
      className="lights"
      onClick={() => {
        setTheme(theme === "dark" ? "light" : "dark");
      }}
    >
      <span className="lights-rocker" aria-hidden="true" />
      dark
    </button>
  );
};

const Navbar: React.FC = () => {
  const photosWarmed = useRef(false);

  // Hovering or focusing "photography" starts loading the first page of thumbnails.
  const warmPhotos = (): void => {
    if (photosWarmed.current || !canPrefetch()) return;
    photosWarmed.current = true;
    photos.slice(0, PHOTOS_PER_PAGE).forEach((f) => {
      const img = new Image();
      img.src = photoThumb(f);
    });
  };

  return (
    <div className="wrap">
      <header className="site-header">
        <Link to="/" className="tape">
          Sean Finch
        </Link>
        <nav aria-label="Main" className="site-nav">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onMouseEnter={link.to === "/photography" ? warmPhotos : undefined}
              onFocus={link.to === "/photography" ? warmPhotos : undefined}
            >
              {link.text}
            </NavLink>
          ))}
        </nav>
        <LightsSwitch />
      </header>
    </div>
  );
};

export default Navbar;
