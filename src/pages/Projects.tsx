import type React from "react";
import { usePageMeta } from "../hooks/usePageMeta";
import { Link } from "react-router-dom";
import { projects, SHELVES } from "../data/projects";
import { Rack } from "../components/Rack";
import { SHELF_ICONS } from "../lib/shelf-icons";

const Projects: React.FC = () => {
  usePageMeta("Projects", "Security, homelab and software projects by Sean Finch.");

  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Projects</h1>
        <p>
          Things I've built, for class, for clients and on my own. Press{" "}
          <span className="kbd-live">▶ Live</span> to open a running demo, or a unit for its spec
          sheet.
        </p>
      </header>

      {SHELVES.map((shelf) => {
        const Icon = SHELF_ICONS[shelf.id];
        const onShelf = projects.filter((p) => p.shelf === shelf.id);
        return (
          <section key={shelf.id} aria-labelledby={`shelf-${shelf.id}`} data-accent={shelf.id}>
            <h2 id={`shelf-${shelf.id}`} className="section-title">
              <span className="shelf-tape">
                <Icon aria-hidden="true" focusable="false" />
                {shelf.label}
              </span>
              <span className="shelf-count" aria-hidden="true">
                {onShelf.length}U
              </span>
            </h2>
            <Rack projects={onShelf} label={shelf.label} />
          </section>
        );
      })}

      <p className="consult">
        Open to small consulting work: <Link to="/contact">get in touch</Link>.
      </p>
    </div>
  );
};

export default Projects;
