import type React from "react";
import { usePageMeta } from "../hooks/usePageMeta";
import { Link } from "react-router-dom";
import { projects, SHELVES } from "../data/projects";
import { Rack } from "../components/Rack";

const Projects: React.FC = () => {
  usePageMeta("Projects", "Security, homelab and software projects by Sean Finch.");

  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Projects</h1>
        <p>
          Things I've built, for class, for clients and on my own. Units tagged "for a client" were
          built for someone who came to me or my team.
        </p>
      </header>

      {SHELVES.map((shelf) => (
        <section key={shelf.id} aria-labelledby={`shelf-${shelf.id}`} data-accent={shelf.id}>
          <h2 id={`shelf-${shelf.id}`} className="section-title">
            <span className="shelf-tape">{shelf.label}</span>
          </h2>
          <Rack projects={projects.filter((p) => p.shelf === shelf.id)} label={shelf.label} />
        </section>
      ))}

      <p className="consult">
        Open to small consulting work: <Link to="/contact">get in touch</Link>.
      </p>
    </div>
  );
};

export default Projects;
