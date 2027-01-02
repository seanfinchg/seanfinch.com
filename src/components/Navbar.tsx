import type React from "react";
import { useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { photos, PHOTOS_PER_PAGE, photoThumb } from "../data/photos";
import { canPrefetch } from "../utils/idle";

const links = [
  { to: "/", text: "home" },
  { to: "/projects", text: "projects" },
  { to: "/experience", text: "experience" },
  { to: "/photography", text: "photography" },
  { to: "/contact", text: "contact" },
  { to: "/about", text: "about" },
];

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
      </header>
    </div>
  );
};

export default Navbar;
