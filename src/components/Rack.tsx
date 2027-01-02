import type React from "react";
import { Link } from "react-router-dom";
import type { ProjectProps, ProjectStatus } from "../data/projects";

export const Led: React.FC<{ status: ProjectStatus }> = ({ status }) => (
  <span className="led" data-status={status}>
    <span className="sr-only">Status: </span>
    {status}
  </span>
);

const ProjectLinks: React.FC<{ project: ProjectProps }> = ({ project }) => (
  <>
    {project.demoLink?.startsWith("/") && <Link to={project.demoLink}>open</Link>}
    {project.demoLink && !project.demoLink.startsWith("/") && <a href={project.demoLink}>open</a>}
    {project.diagrams && <Link to="/projects/homelab">diagrams</Link>}
    {project.githubLink && <a href={project.githubLink}>code</a>}
  </>
);

/** One project as a 1U unit: label, one line, status LED and links. */
export const RackUnit: React.FC<{ project: ProjectProps; u: number }> = ({ project, u }) => (
  <li className="unit">
    <span className="unit-u" aria-hidden="true">
      U{u}
    </span>
    <div>
      <h3 className="unit-name">{project.title}</h3>
      <p className="unit-stack">{project.technologies.slice(0, 3).join(" · ")}</p>
    </div>
    <p className="unit-summary">{project.summary}</p>
    <div className="unit-status">
      <Led status={project.status} />
      <ProjectLinks project={project} />
    </div>
  </li>
);

export const Rack: React.FC<{ projects: ProjectProps[]; label: string }> = ({
  projects,
  label,
}) => (
  <ol className="rack" aria-label={label}>
    {projects.map((project, i) => (
      <RackUnit key={project.title} project={project} u={i + 1} />
    ))}
  </ol>
);
