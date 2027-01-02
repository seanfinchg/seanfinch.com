import type React from "react";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../contexts/themeContext";
import { diagramViewerUrl, homelab as homelabProject } from "../utils/diagrams";
import { usePageMeta } from "../hooks/usePageMeta";

const HomelabDiagrams: React.FC = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [selectedDiagram, setSelectedDiagram] = useState("storage");
  const [loading, setLoading] = useState(true);

  const currentDiagram = homelabProject?.diagrams?.find((d) => d.name === selectedDiagram);

  usePageMeta(
    homelabProject?.title ?? "Homelab",
    "Interactive diagrams of Sean Finch's homelab: storage and networking.",
  );

  useEffect(() => {
    if (!homelabProject?.diagrams) void navigate("/404");
  }, [navigate]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional loader reset on input change
    setLoading(true);
  }, [theme, selectedDiagram]);

  if (!homelabProject?.diagrams || !currentDiagram) {
    return null;
  }

  const viewerUrl = diagramViewerUrl(currentDiagram.file, theme === "dark");

  return (
    <div className="wrap flex h-[85vh] flex-col">
      <div className="flex flex-col gap-3 py-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-baseline gap-4">
          <Link className="back mt-0" to="/projects#homelab">
            ← projects
          </Link>
          <h1 className="text-2xl font-semibold">{homelabProject.title}</h1>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Diagram">
          {homelabProject.diagrams.map((diagram) => (
            <button
              key={diagram.name}
              type="button"
              className="button"
              aria-pressed={selectedDiagram === diagram.name}
              disabled={diagram.name === "networking"}
              onClick={() => {
                setSelectedDiagram(diagram.name);
              }}
            >
              {diagram.label}
              {diagram.name === "networking" && " (coming soon)"}
            </button>
          ))}
        </div>
      </div>

      <div className="min-h-0 flex-1 border border-line">
        {loading && (
          <div className="flex h-full items-center justify-center bg-panel">
            <p className="font-monospace">Loading diagram…</p>
          </div>
        )}
        <iframe
          src={viewerUrl}
          className="h-full w-full border-0"
          onLoad={() => {
            setLoading(false);
          }}
          title={currentDiagram.label}
        />
      </div>
    </div>
  );
};

export default HomelabDiagrams;
