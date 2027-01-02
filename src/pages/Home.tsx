import type React from "react";
import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";
import { experiences } from "../data/experiences";
import { personalProjects, projects } from "../data/projects";
import { photoAlt, photoStacks, photoThumb } from "../data/photos";
import {
  getCurrentExperience,
  getNextExperience,
  hasActiveExperience,
  startLabel,
  startMonth,
} from "../utils/experienceUtils";
import { Rack } from "../components/Rack";

const LOG_LENGTH = 5;
const PHOTO_COUNT = 6;

const Home: React.FC = () => {
  usePageMeta(
    "Home",
    "Incoming Security Engineer at Palo Alto Networks, previously at Neuralink. Computer Science at Northeastern University, class of 2027. Security engineering, homelab, music and photography.",
  );

  const current = getCurrentExperience();
  const next = getNextExperience();
  const featured = projects.filter((p) => p.featured);
  const stacks = photoStacks.slice(0, PHOTO_COUNT);

  return (
    <div className="wrap">
      <section className="intro">
        <div>
          <h1>Sean Finch</h1>
          <p className="role">Incoming security engineer at Palo Alto Networks</p>
          <p>
            Computer science at Northeastern, class of 2027, with a music minor. Before this I
            interned at Palo Alto Networks and Neuralink. Off the clock I run a homelab, sing and
            take street photos.
          </p>
        </div>
        <dl className="spec" aria-label="Quick facts">
          <div>
            <dt>school</dt>
            <dd>Northeastern, B.S. CS, music minor</dd>
          </div>
          {current && (
            <div>
              <dt>{hasActiveExperience() ? "now" : "last"}</dt>
              <dd>
                {current.company}, {current.title}
              </dd>
            </div>
          )}
          {next && (
            <div>
              <dt>next</dt>
              <dd>
                {next.company}, {startLabel(next.dateRange)}
              </dd>
            </div>
          )}
          <div>
            <dt>before</dt>
            <dd>Neuralink · Audax Group · CENIC</dd>
          </div>
          <div>
            <dt>from</dt>
            <dd>Orange County, CA</dd>
          </div>
          <div>
            <dt>links</dt>
            <dd>
              <a href="/resume.pdf">résumé</a> · <a href="https://github.com/seanfinchg">github</a>{" "}
              · <a href="https://www.linkedin.com/in/sean-finch-g">linkedin</a>
            </dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="rack-title">
        <h2 id="rack-title" className="section-title">
          Rack
        </h2>
        <Rack projects={featured} label="Selected projects" />
        <Link className="more" to="/projects">
          all {personalProjects.length} projects →
        </Link>
      </section>

      <div className="two-up">
        <section aria-labelledby="log-title">
          <h2 id="log-title" className="section-title">
            Log
          </h2>
          <ol className="log">
            {experiences.slice(0, LOG_LENGTH).map((exp) => (
              <li key={`${exp.company} ${exp.dateRange}`}>
                <time>{startMonth(exp.dateRange)}</time>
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

        <section aria-labelledby="photos-title">
          <h2 id="photos-title" className="section-title">
            Off duty
          </h2>
          <div className="film">
            {stacks.map((stack) => (
              <Link key={stack.id} to={`/photography?photo=${stack.id}`}>
                <img
                  src={photoThumb(stack.files[stack.cover] ?? "")}
                  alt={photoAlt(stack.id)}
                  width={500}
                  height={500}
                  loading="lazy"
                  decoding="async"
                />
              </Link>
            ))}
          </div>
          <Link className="more" to="/photography">
            photography →
          </Link>
        </section>
      </div>
    </div>
  );
};

export default Home;
