import type React from "react";
import { usePageMeta } from "../hooks/usePageMeta";
import { Link } from "react-router-dom";
import { clientProjects, personalProjects, SHELVES } from "../data/projects";
import { Rack } from "../components/Rack";

const Projects: React.FC = () => {
  usePageMeta("Projects", "Security, homelab and software projects by Sean Finch.");

  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Projects</h1>
        <p>
          Things I've built because I wanted to, and for class. Work people came to me for is on the
          client shelf at the bottom.
        </p>
      </header>

      {SHELVES.map((shelf) => (
        <section key={shelf.id} aria-labelledby={`shelf-${shelf.id}`} data-accent={shelf.id}>
          <h2 id={`shelf-${shelf.id}`} className="section-title">
            <span className="shelf-tape">{shelf.label}</span>
          </h2>
          <Rack
            projects={personalProjects.filter((p) => p.shelf === shelf.id)}
            label={shelf.label}
          />
        </section>
      ))}

      <section aria-labelledby="shelf-client" data-accent="client">
        <h2 id="shelf-client" className="section-title">
          <span className="shelf-tape">Client work</span>
        </h2>
        <Rack projects={clientProjects} label="Client work" />
        <Link className="more" to="/client-work">
          client work and consulting →
        </Link>
      </section>
    </div>
  );
};

export default Projects;
