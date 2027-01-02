import type React from "react";
import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";
import { aboutBio, aboutSummary, interests, skillGroups } from "../data/about";
import { StackChips } from "../components/Stack";
import { LuWrench } from "react-icons/lu";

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
          <p className="about-links">
            <a className="button" href="/resume.pdf">
              résumé (PDF)
            </a>
            <Link className="button" to="/experience">
              experience
            </Link>
          </p>
        </div>
      </section>

      <section aria-labelledby="skills-heading">
        <h2 id="skills-heading" className="section-title" data-accent="web">
          <span className="shelf-tape">
            <LuWrench aria-hidden="true" focusable="false" />
            Technical skills
          </span>
        </h2>
        <dl className="skills">
          {skillGroups.map(({ label, items }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                <StackChips items={items} label={label} />
              </dd>
            </div>
          ))}
          <div>
            <dt>Off the clock</dt>
            <dd>
              <StackChips items={interests} label="Off the clock" />
            </dd>
          </div>
        </dl>
      </section>

      <p className="about-lead">
        I've led two student organizations,{" "}
        <Link to="/experience#alpha-phi-omega">Alpha Phi Omega</Link> and the{" "}
        <Link to="/experience#nu-choral-society">NU Choral Society</Link>; both are on the
        Experience page.
      </p>
    </div>
  );
};

export default About;
