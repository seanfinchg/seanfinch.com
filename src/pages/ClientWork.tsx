import type React from "react";
import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";
import { clientProjects } from "../data/projects";
import { Rack } from "../components/Rack";

const ClientWork: React.FC = () => {
  usePageMeta("Client work", "Projects Sean Finch built for clients, alone or with a team.");

  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Client work</h1>
        <p>
          Things people came to me for, alone or with a team. What I build for myself is under{" "}
          <Link to="/projects">projects</Link>.
        </p>
      </header>

      <section aria-labelledby="shelf-client" data-accent="client">
        <h2 id="shelf-client" className="section-title">
          <span className="shelf-tape">For clients</span>
        </h2>
        <Rack projects={clientProjects} label="Client work" />
      </section>

      <p className="consult">
        Open to small consulting work: <Link to="/contact">get in touch</Link>.
      </p>
    </div>
  );
};

export default ClientWork;
