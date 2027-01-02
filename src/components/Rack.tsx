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

// The full write-up under a unit, on the Projects page.
const SpecSheet: React.FC<{ project: ProjectProps }> = ({ project }) => (
  <div className="unit-detail">
    {Array.isArray(project.description) ? (
      <ul>
        {project.description.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    ) : (
      <p>{project.description}</p>
    )}
    <dl>
      <div>
        <dt>when</dt>
        <dd>{project.dateRange}</dd>
      </div>
      <div>
        <dt>stack</dt>
        <dd>{project.technologies.join(" · ")}</dd>
      </div>
    </dl>
  </div>
);

interface RackUnitProps {
  project: ProjectProps;
  u: number;
  /** Show the full description, dates and stack under the unit. */
  detail?: boolean;
}

/** One project as a 1U unit: label, one line, status LED and links. */
export const RackUnit: React.FC<RackUnitProps> = ({ project, u, detail = false }) => (
  <li className="unit" id={detail ? project.slug : undefined}>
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
    {detail && <SpecSheet project={project} />}
  </li>
);

interface RackProps {
  projects: ProjectProps[];
  label: string;
  detail?: boolean;
}

export const Rack: React.FC<RackProps> = ({ projects, label, detail = false }) => (
  <ol className="rack" aria-label={label}>
    {projects.map((project, i) => (
      <RackUnit key={project.slug} project={project} u={i + 1} detail={detail} />
    ))}
  </ol>
);
