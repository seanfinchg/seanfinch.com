import type React from "react";
import { usePageMeta } from "../hooks/usePageMeta";
import {
  aboutBio,
  aboutStatus,
  aboutSummary,
  interests,
  leadership,
  skillGroups,
} from "../data/about";

const About: React.FC = () => {
  usePageMeta(
    "About",
    "About Sean Finch: incoming Security Engineer at Palo Alto Networks, previously at Neuralink. Computer Science student at Northeastern who also runs a homelab, sings and takes street photos.",
  );

  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Sean Finch</h1>
        <p>{aboutSummary}</p>
      </header>

      <section className="about" aria-labelledby="bio-heading">
        <img
          src="/SeanPortrait-960.webp"
          srcSet="/SeanPortrait-480.webp 480w, /SeanPortrait-960.webp 960w, /SeanPortrait-1440.webp 1440w"
          sizes="(min-width: 760px) 300px, 240px"
          width={960}
          height={1440}
          fetchPriority="high"
          alt="Portrait of Sean Finch"
        />
        <div className="prose">
          <h2 id="bio-heading" className="sr-only">
            Bio
          </h2>
          {aboutBio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <dl className="skills">
            <div>
              <dt>school</dt>
              <dd>{aboutStatus.education}</dd>
            </div>
            <div>
              <dt>work</dt>
              <dd>{aboutStatus.job}</dd>
            </div>
            <div>
              <dt>résumé</dt>
              <dd>
                <a href="/resume.pdf">resume.pdf</a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section aria-labelledby="skills-heading">
        <h2 id="skills-heading" className="section-title">
          Technical skills
        </h2>
        <dl className="skills">
          {skillGroups.map(({ label, items }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{items.join(", ")}</dd>
            </div>
          ))}
          <div>
            <dt>Off the clock</dt>
            <dd>{interests.join(", ")}</dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="leadership-heading">
        <h2 id="leadership-heading" className="section-title">
          Leadership
        </h2>
        <ol className="roles">
          {leadership.map((entry) => (
            <li key={entry.name} className="role">
              <p className="role-when">
                {entry.badge}
                {entry.active && (
                  <>
                    <br />
                    <span className="led" data-status="live">
                      now
                    </span>
                  </>
                )}
              </p>
              <div>
                <h3 className="role-title">
                  {entry.logo && <img src={entry.logo} alt="" width={28} height={28} />}
                  <a href={entry.url}>{entry.name}</a>
                </h3>
                <p className="mt-1">{entry.description}</p>
                <dl className="skills">
                  {entry.roles.map(({ role, period }) => (
                    <div key={role}>
                      <dt>{period}</dt>
                      <dd>{role}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
};

export default About;
