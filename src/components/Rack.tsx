import type React from "react";
import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import type { ProjectProps, ProjectStatus } from "../data/projects";

export const Led: React.FC<{ status: ProjectStatus }> = ({ status }) => (
  <span className="led" data-status={status}>
    <span className="sr-only">Status: </span>
    {status}
  </span>
);

// "open", "diagrams" and "code", each with the project name for screen readers.
const ProjectLinks: React.FC<{ project: ProjectProps }> = ({ project }) => {
  const name = <span className="sr-only"> {project.title}</span>;
  return (
    <>
      {project.demoLink?.startsWith("/") && <Link to={project.demoLink}>open{name}</Link>}
      {project.demoLink && !project.demoLink.startsWith("/") && (
        <a href={project.demoLink}>open{name}</a>
      )}
      {project.diagrams && <Link to="/projects/homelab">diagrams{name}</Link>}
      {project.githubLink && <a href={project.githubLink}>code{name}</a>}
    </>
  );
};

// Arrow keys move between the unit faces in one rack, Home and End jump to
// the ends. Tab still works as usual; this is just quicker.
const moveBetweenUnits = (e: React.KeyboardEvent<HTMLElement>): void => {
  const faces = [...(e.currentTarget.closest("ol")?.querySelectorAll("summary") ?? [])];
  const i = faces.indexOf(e.currentTarget);
  const target = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: faces.length - 1 }[e.key];
  if (target === undefined || !faces[target]) return;
  e.preventDefault();
  faces[target].focus();
};

/**
 * One project as a 1U unit. The face shows the name, one line and the status
 * LED; opening it slides out the spec sheet with the full write-up and links.
 * It's a plain <details>, so it opens without JavaScript too.
 */
export const RackUnit: React.FC<{ project: ProjectProps; u: number }> = ({ project, u }) => {
  const ref = useRef<HTMLDetailsElement>(null);
  const { hash } = useLocation();

  // /projects#electa opens that unit and brings it into view.
  useEffect(() => {
    if (hash !== `#${project.slug}` || !ref.current) return;
    ref.current.open = true;
    ref.current.scrollIntoView({ block: "center" });
  }, [hash, project.slug]);

  return (
    // The accent is the shelf's cable colour; client work has its own.
    <li
      className="unit"
      id={project.slug}
      data-accent={project.kind === "client" ? "client" : project.shelf}
    >
      <details ref={ref}>
        <summary className="unit-face" onKeyDown={moveBetweenUnits}>
          <span className="unit-u" aria-hidden="true">
            U{u}
          </span>
          <span>
            <h3 className="unit-name">
              {project.title}
              {project.kind === "client" && <span className="unit-tag">client</span>}
            </h3>
            <span className="unit-stack">{project.technologies.slice(0, 3).join(" · ")}</span>
          </span>
          <span className="unit-summary">{project.summary}</span>
          <Led status={project.status} />
          <span className="unit-handle" aria-hidden="true">
            +
          </span>
        </summary>
        <div className="unit-detail">
          {project.note && <p className="unit-note">{project.note}</p>}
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
          <p className="unit-links">
            <ProjectLinks project={project} />
          </p>
        </div>
      </details>
    </li>
  );
};

export const Rack: React.FC<{ projects: ProjectProps[]; label: string }> = ({
  projects,
  label,
}) => (
  <ol className="rack" aria-label={label}>
    {projects.map((project, i) => (
      <RackUnit key={project.slug} project={project} u={i + 1} />
    ))}
  </ol>
);
