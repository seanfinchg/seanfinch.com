import type React from "react";
import { usePageMeta } from "../hooks/usePageMeta";
import { experiences } from "../data/experiences";
import { isCurrentlyActive } from "../utils/experienceUtils";
import { LuScrollText } from "react-icons/lu";

const Experience: React.FC = () => {
  usePageMeta(
    "Experience",
    "Security internships and co-ops at Palo Alto Networks, Neuralink, Audax Group and CENIC, plus student leadership and volunteering.",
  );

  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Experience</h1>
        <p>Jobs, internships, student leadership and volunteering, each tagged by kind.</p>
      </header>

      <h2 className="section-title" data-accent="security">
        <span className="shelf-tape">
          <LuScrollText aria-hidden="true" focusable="false" />
          Log
        </span>
      </h2>
      <ol className="roles">
        {experiences.map((exp) => (
          <li key={`${exp.company} ${exp.type} ${exp.dateRange}`} className="role" id={exp.slug}>
            <p className="role-when">
              {exp.dateRange}
              <br />
              {exp.location}
              {isCurrentlyActive(exp.dateRange) && (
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
                {exp.logo && <img src={exp.logo} alt="" width={56} height={56} loading="lazy" />}
                <a href={exp.companyUrl}>{exp.company}</a>
              </h3>
              <p className="role-job">
                <span className="type-tag" data-type={exp.type}>
                  {exp.type}
                </span>
                {exp.title}
              </p>
              <ul>
                {exp.description.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              {exp.roles && (
                <dl className="skills">
                  {exp.roles.map(({ role, period, active }) => (
                    <div key={role + period}>
                      <dt>{period}</dt>
                      <dd>
                        {role}
                        {active && (
                          <span className="led" data-status="live">
                            {" "}
                            now
                          </span>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Experience;
