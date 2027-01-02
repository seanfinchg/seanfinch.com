import type React from "react";
import { usePageMeta } from "../hooks/usePageMeta";
import { projects, SHELVES } from "../data/projects";
import { Rack } from "../components/Rack";

const Projects: React.FC = () => {
  usePageMeta("Projects", "Security, homelab and software projects by Sean Finch.");

  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Projects</h1>
        <p>Things I've built, for class and on my own.</p>
      </header>

      {SHELVES.map((shelf) => (
        <section key={shelf.id} aria-labelledby={`shelf-${shelf.id}`}>
          <h2 id={`shelf-${shelf.id}`} className="section-title">
            {shelf.label}
          </h2>
          <Rack
            projects={projects.filter((p) => p.shelf === shelf.id)}
            label={shelf.label}
            detail
          />
        </section>
      ))}
    </div>
  );
};

export default Projects;
