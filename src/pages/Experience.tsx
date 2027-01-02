import type React from "react";
import { usePageMeta } from "../hooks/usePageMeta";
import { experiences } from "../data/experiences";
import { isCurrentlyActive } from "../utils/experienceUtils";

const Experience: React.FC = () => {
  usePageMeta(
    "Experience",
    "Security internships and co-ops at Palo Alto Networks, Neuralink, Audax Group, CENIC and others.",
  );

  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Experience</h1>
        <p>Internships, co-ops and earlier roles, newest first.</p>
      </header>

      <h2 className="section-title" data-accent="security">
        <span className="shelf-tape">Log</span>
      </h2>
      <ol className="roles">
        {experiences.map((exp) => (
          <li key={`${exp.company} ${exp.dateRange}`} className="role">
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
              <p className="role-job">{exp.title}</p>
              <ul>
                {exp.description.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Experience;
