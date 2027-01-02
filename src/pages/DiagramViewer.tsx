import type React from "react";
import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useTheme } from "../contexts/themeContext";
import { diagramViewerUrl, homelab as project } from "../utils/diagrams";
import { usePageMeta } from "../hooks/usePageMeta";

const DiagramViewer: React.FC = () => {
  const { diagramName } = useParams<{
    diagramName: string;
  }>();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [loading, setLoading] = useState(true);

  const diagram = project?.diagrams?.find((d) => d.name === diagramName);

  usePageMeta(diagram ? `${diagram.label} · ${project?.title ?? "Homelab"}` : "Homelab");

  useEffect(() => {
    if (!project || !diagram) {
      void navigate("/404");
    }
  }, [diagram, navigate]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional loader reset on theme change
    setLoading(true);
  }, [theme]);

  if (!project || !diagram) {
    return null;
  }

  const viewerUrl = diagramViewerUrl(diagram.file, theme === "dark");

  return (
    <div className="wrap">
      <Link className="back" to="/projects/homelab">
        ← homelab
      </Link>
      <header className="page-head">
        <h1>{project.title}</h1>
        <p>{diagram.label}</p>
      </header>

      <div className="relative mt-6 h-[calc(100vh-250px)] min-h-[600px] w-full border border-line">
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="font-monospace">Loading diagram…</p>
          </div>
        )}
        <iframe
          key={theme}
          src={viewerUrl}
          className="h-full w-full border-0"
          title={diagram.label}
          onLoad={() => {
            setLoading(false);
          }}
        />
      </div>

      {project.diagrams && project.diagrams.length > 1 && (
        <>
          <h2 className="section-title">Other diagrams</h2>
          <div className="flex flex-wrap gap-3">
            {project.diagrams
              .filter((d) => d.name !== diagramName)
              .map((d) => (
                <Link key={d.name} className="button" to={`/projects/homelab/${d.name}`}>
                  {d.label}
                </Link>
              ))}
          </div>
        </>
      )}
    </div>
  );
};

export default DiagramViewer;
