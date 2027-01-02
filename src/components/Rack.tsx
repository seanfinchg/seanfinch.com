import type React from "react";
import { useEffect, useRef } from "react";
import type { IconType } from "react-icons";
import {
  LuClock,
  LuExternalLink,
  LuGamepad2,
  LuHandshake,
  LuHardDrive,
  LuLayoutTemplate,
  LuNetwork,
  LuPlay,
  LuPlug,
  LuRadar,
  LuServer,
  LuTerminal,
  LuFolderUp,
} from "react-icons/lu";
import { SiGithub } from "react-icons/si";
import { Link, useLocation } from "react-router-dom";
import type { ProjectProps, ProjectStatus, Shelf } from "../data/projects";
import { SHELF_ICONS } from "../lib/shelf-icons";
import { StackChips, StackStrip } from "./Stack";

// A glyph for units that have no public site to screenshot.
const UNIT_ICONS: Record<string, IconType> = {
  homelab: LuServer,
  "port-scanner": LuRadar,
  "attack-surface-mapper": LuNetwork,
  whenabouts: LuClock,
  "personal-website": LuLayoutTemplate,
  nufs: LuHardDrive,
  threetrios: LuGamepad2,
  "mini-shell": LuTerminal,
  "ftp-client": LuFolderUp,
  "tcp-client": LuPlug,
};

/** The demo a unit's Live button opens, if it has a real one (not this site, not a placeholder). */
const liveDemo = (project: ProjectProps): string | undefined =>
  project.demoLink && !project.placeholderDemo && project.demoLink !== "https://seanfinch.com/"
    ? project.demoLink
    : undefined;

const Led: React.FC<{ status: ProjectStatus }> = ({ status }) => (
  <span className="led" data-status={status}>
    <span className="sr-only">Status: </span>
    {status}
  </span>
);

// A link that stays in the app for "/..." paths and leaves it otherwise.
const AnyLink: React.FC<{
  to: string;
  className?: string;
  children: React.ReactNode;
  "aria-label"?: string;
}> = ({ to, children, ...rest }) =>
  to.startsWith("/") ? (
    <Link to={to} {...rest}>
      {children}
    </Link>
  ) : (
    <a href={to} {...rest}>
      {children}
    </a>
  );

// "open", "diagrams" and "code", each with the project name for screen readers.
const ProjectLinks: React.FC<{ project: ProjectProps }> = ({ project }) => {
  const name = <span className="sr-only"> {project.title}</span>;
  return (
    <>
      {project.demoLink && (
        <AnyLink to={project.demoLink}>
          <LuExternalLink aria-hidden="true" focusable="false" />
          open{name}
        </AnyLink>
      )}
      {project.diagrams && (
        <Link to="/projects/homelab">
          <LuNetwork aria-hidden="true" focusable="false" />
          diagrams{name}
        </Link>
      )}
      {project.githubLink && (
        <a href={project.githubLink}>
          <SiGithub aria-hidden="true" focusable="false" />
          code{name}
        </a>
      )}
    </>
  );
};

/** The faceplate on the left of a unit: a screenshot of the live site, or a glyph. */
const UnitTile: React.FC<{ project: ProjectProps; u: number }> = ({ project, u }) => {
  const Icon = UNIT_ICONS[project.slug] ?? SHELF_ICONS[project.shelf];
  return (
    <span className="unit-tile" aria-hidden="true">
      {project.preview ? (
        <img
          src={`/thumbs/${project.slug}.webp`}
          alt=""
          width={96}
          height={60}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <Icon focusable="false" />
      )}
      <span className="unit-u">U{u}</span>
    </span>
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
const RackUnit: React.FC<{ project: ProjectProps; u: number }> = ({ project, u }) => {
  const ref = useRef<HTMLDetailsElement>(null);
  const { hash } = useLocation();

  // /projects#electa opens that unit and brings it into view.
  useEffect(() => {
    if (hash !== `#${project.slug}` || !ref.current) return;
    ref.current.open = true;
    ref.current.scrollIntoView({ block: "center" });
  }, [hash, project.slug]);

  const demo = liveDemo(project);

  return (
    <li
      className="unit"
      id={project.slug}
      data-accent={project.shelf}
      data-kind={project.kind}
      data-live={demo ? "" : undefined}
      style={{ "--i": u - 1 } as React.CSSProperties}
    >
      <details ref={ref}>
        <summary className="unit-face" onKeyDown={moveBetweenUnits}>
          <UnitTile project={project} u={u} />
          <span className="unit-id">
            <h3 className="unit-name">
              {project.title}
              {project.kind === "client" && (
                <span className="unit-tag">
                  <LuHandshake aria-hidden="true" focusable="false" />
                  {project.clientTag ?? "for a client"}
                </span>
              )}
            </h3>
            <StackStrip items={project.technologies.slice(0, 4)} />
          </span>
          <span className="unit-summary">{project.summary}</span>
          {/* With a demo, the Live button (outside the summary) sits in this slot. */}
          {demo ? (
            <span className="unit-slot">
              <span className="sr-only">Status: {project.status}</span>
            </span>
          ) : (
            <Led status={project.status} />
          )}
          <span className="unit-handle" aria-hidden="true">
            +
          </span>
        </summary>
        <div className="unit-detail">
          <div className="unit-sheet">
            <div>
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
            </div>
            {project.preview && demo && (
              <AnyLink to={demo} className="unit-shot">
                <img
                  src={`/thumbs/${project.slug}.webp`}
                  alt={`${project.title}, home page`}
                  width={400}
                  height={250}
                  loading="lazy"
                  decoding="async"
                />
              </AnyLink>
            )}
          </div>
          <dl>
            <div>
              <dt>when</dt>
              <dd>{project.dateRange}</dd>
            </div>
          </dl>
          <StackChips items={project.technologies} label={`${project.title} stack`} />
          <p className="unit-links">
            <ProjectLinks project={project} />
          </p>
        </div>
      </details>
      {demo && (
        <AnyLink to={demo} className="unit-live" aria-label={`Live demo: ${project.title}`}>
          <span className="led" data-status={project.status} aria-hidden="true" />
          <LuPlay aria-hidden="true" focusable="false" />
          Live
        </AnyLink>
      )}
    </li>
  );
};

/**
 * Power the rack on when it scrolls into view: the LEDs and cable stripes
 * start dark and light up one unit after another. Only with JavaScript and
 * motion allowed; otherwise the rack is simply on.
 */
const usePowerOn = (ref: React.RefObject<HTMLOListElement | null>): void => {
  useEffect(() => {
    const rack = ref.current;
    if (!rack || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    rack.dataset["power"] = "off";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        rack.dataset["power"] = "on";
        io.disconnect();
      },
      { threshold: 0.1 },
    );
    io.observe(rack);
    return () => {
      io.disconnect();
      delete rack.dataset["power"];
    };
  }, [ref]);
};

/**
 * A rack of units. highlight picks out one shelf's units, or the client
 * units (from the patch panel on the home page); the others stay as they are.
 */
export const Rack: React.FC<{
  projects: ProjectProps[];
  label: string;
  highlight?: Shelf | "client" | undefined;
  id?: string;
}> = ({ projects, label, highlight, id }) => {
  const ref = useRef<HTMLOListElement>(null);
  usePowerOn(ref);
  return (
    <ol className="rack" aria-label={label} data-patch={highlight} id={id} ref={ref}>
      {projects.map((project, i) => (
        <RackUnit key={project.slug} project={project} u={i + 1} />
      ))}
    </ol>
  );
};
