import type React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";
import { experiences } from "../data/experiences";
import { offDuty } from "../data/about";
import { projects, type Shelf } from "../data/projects";
import { startMonth } from "../utils/experienceUtils";
import { Rack } from "../components/Rack";
import { PatchPanel } from "../components/PatchPanel";
import { FilmStrip } from "../components/FilmStrip";

const LOG_LENGTH = 5;

// One port per cable colour on the home rack (no coursework is featured).
const PORTS: readonly { id: Shelf | "client"; label: string }[] = [
  { id: "security", label: "security" },
  { id: "web", label: "web" },
  { id: "client", label: "for clients" },
];

const Home: React.FC = () => {
  usePageMeta(
    "Home",
    "Sean Finch: security engineering, a homelab, choral singing and street photography. Joining Palo Alto Networks full time in 2027.",
  );

  const featured = projects.filter((p) => p.featured);
  // The log is jobs; leadership and volunteering have their own tags on /experience.
  const work = experiences.filter((e) => e.type !== "leadership" && e.type !== "volunteer");
  const office = experiences
    .filter((e) => e.type === "leadership")
    .flatMap((e) =>
      (e.roles ?? [])
        .filter((r) => r.active)
        .map((r) => ({ text: `${r.role}, ${e.company}`, to: `/experience#${e.slug ?? ""}` })),
    )[0];
  const [patch, setPatch] = useState<Shelf | "client" | undefined>();

  return (
    <div className="wrap">
      <section className="intro">
        <div>
          <h1>Sean Finch</h1>
          <p className="intro-role">
            <span className="led" data-status="live" aria-hidden="true" />
            Incoming security engineer at Palo Alto Networks
          </p>
          <p className="intro-prev">
            previously <b>Neuralink</b> ·{" "}
            <span className="nb">
              <b>Palo Alto Networks</b> (intern)
            </span>{" "}
            · <b>Audax Group</b>
          </p>
          <p className="intro-links">
            <a className="button" href="/resume.pdf">
              résumé
            </a>
            <a className="button" href="https://github.com/seanfinchg">
              github
            </a>
            <a className="button" href="https://www.linkedin.com/in/sean-finch-g">
              linkedin
            </a>
          </p>
        </div>
        <dl className="spec" aria-label="Quick facts">
          <div>
            <dt>school</dt>
            <dd>Northeastern, B.S. CS, music minor, class of 2027</dd>
          </div>
          {office && (
            <div>
              <dt>now</dt>
              <dd>
                <Link to={office.to}>{office.text}</Link>
              </dd>
            </div>
          )}
          <div>
            <dt>starts</dt>
            <dd>July 2027, Santa Clara, CA</dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="rack-title">
        <div className="rack-head">
          <h2 id="rack-title" className="section-title" data-accent="web">
            <span className="shelf-tape">Rack</span>
          </h2>
          <PatchPanel ports={PORTS} value={patch} onChange={setPatch} controls="home-rack" />
        </div>
        <Rack id="home-rack" projects={featured} label="Selected projects" highlight={patch} />
        <Link className="more" to="/projects">
          all {projects.length} projects →
        </Link>
      </section>

      <div className="two-up">
        <section aria-labelledby="log-title">
          <h2 id="log-title" className="section-title" data-accent="security">
            <span className="shelf-tape">Log</span>
          </h2>
          <ol className="log">
            {work.slice(0, LOG_LENGTH).map((exp) => (
              <li key={`${exp.company} ${exp.dateRange}`}>
                <time>{startMonth(exp.dateRange)}</time>
                {exp.logo ? (
                  <img src={exp.logo} alt="" width={36} height={36} loading="lazy" />
                ) : (
                  <span />
                )}
                <span>
                  <b>{exp.company}</b> · {exp.title}
                </span>
              </li>
            ))}
          </ol>
          <Link className="more" to="/experience">
            full log →
          </Link>
        </section>

        <section aria-labelledby="duty-title">
          <h2 id="duty-title" className="section-title" data-accent="client">
            <span className="shelf-tape">Off duty</span>
          </h2>
          <ul className="modules">
            {offDuty.map((m) => (
              <li key={m.id} className="module" data-accent={m.accent}>
                <h3>
                  <span className="module-led" aria-hidden="true" />
                  {m.label}
                </h3>
                <p>{m.line}</p>
                {m.link && (
                  <Link to={m.link.to}>
                    {m.link.text}
                    <span className="sr-only"> ({m.label})</span> →
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <Link className="more" to="/about">
            more about me →
          </Link>
        </section>
      </div>

      <section aria-labelledby="film-title">
        <h2 id="film-title" className="section-title" data-accent="coursework">
          <span className="shelf-tape">Contact sheet</span>
        </h2>
        <FilmStrip />
      </section>
    </div>
  );
};

export default Home;
