import type React from "react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { photoAlt, photoStacks, photoThumb } from "../data/photos";

const FRAMES = 14;

/**
 * A strip of negatives you can flip through: the buttons move it a screen at
 * a time, and the strip itself scrolls with arrow keys, a trackpad or a
 * swipe. Each frame opens that photo.
 */
export const FilmStrip: React.FC = () => {
  const strip = useRef<HTMLUListElement>(null);
  const stacks = photoStacks.slice(0, FRAMES);

  const flip = (dir: 1 | -1): void => {
    const el = strip.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="film">
      <ul
        ref={strip}
        className="film-strip"
        tabIndex={0}
        aria-label="Recent photos, scroll sideways for more"
      >
        {stacks.map((stack, i) => (
          <li key={stack.id}>
            <Link to={`/photography?photo=${stack.id}`}>
              <img
                src={photoThumb(stack.files[stack.cover] ?? "")}
                alt={photoAlt(stack.id)}
                width={500}
                height={500}
                loading="lazy"
                decoding="async"
              />
              <span className="film-frame" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}A
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="film-controls">
        <button
          type="button"
          className="button"
          onClick={() => {
            flip(-1);
          }}
        >
          ← back
        </button>
        <button
          type="button"
          className="button"
          onClick={() => {
            flip(1);
          }}
        >
          next →
        </button>
        <Link className="more" to="/photography">
          all photos →
        </Link>
      </div>
    </div>
  );
};
