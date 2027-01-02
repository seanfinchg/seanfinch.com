import type React from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../contexts/themeContext";
import { getThemeClasses } from "../utils/themeUtils";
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
    <div
      className={`h-[calc(100vh-5rem)] md:h-[calc(100vh-3rem)] flex flex-col ${getThemeClasses(theme)}`}
    >
      <div className="container mx-auto px-4 md:px-4 pt-6 pb-2 md:pt-4 md:pb-1.5 flex-shrink-0">
        <div className="mb-2 md:mb-1">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-1">
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  void navigate("/projects");
                }}
                className="text-blue-500 hover:text-blue-600 font-monospace text-lg md:text-base transition-all"
                title="Back to Projects"
              >
                ←
              </button>
              <h1 className="text-3xl md:text-2xl font-bold font-jost">{homelabProject.title}</h1>
            </div>
            {/* Dropdown on phones, buttons from md up */}
            <div className="md:hidden">
              <select
                aria-label="Diagram"
                value={selectedDiagram}
                onChange={(e) => {
                  if (e.target.value !== "networking") setSelectedDiagram(e.target.value);
                }}
                className="w-full px-4 py-2.5 rounded-lg font-monospace text-base font-semibold border-2 transition-all shadow-sm bg-sky-700 border-sky-700 text-white hover:bg-sky-800 appearance-none select-chevron pr-10"
              >
                {homelabProject.diagrams.map((diagram) => (
                  <option
                    key={diagram.name}
                    value={diagram.name}
                    disabled={diagram.name === "networking"}
                    className="bg-white dark:bg-gray-800 text-dark-mode dark:text-light-mode"
                  >
                    {diagram.label}
                    {diagram.name === "networking" ? " (Coming Soon)" : ""}
                  </option>
                ))}
              </select>
            </div>
            <div className="hidden md:flex flex-wrap gap-2">
              {homelabProject.diagrams.map((diagram) => (
                <button
                  key={diagram.name}
                  onClick={() => {
                    if (diagram.name !== "networking") setSelectedDiagram(diagram.name);
                  }}
                  disabled={diagram.name === "networking"}
                  className={`px-5 py-2 rounded-lg font-monospace text-sm transition-all ${
                    diagram.name === "networking"
                      ? "opacity-40 cursor-not-allowed border border-current"
                      : selectedDiagram === diagram.name
                        ? "bg-sky-700 text-white shadow-lg font-bold"
                        : theme === "light"
                          ? "bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 font-medium"
                          : "bg-white/8 text-slate-300 hover:bg-white/12 border border-white/10 font-medium"
                  }`}
                >
                  {diagram.label}
                  {diagram.name === "networking" && (
                    <span className="ml-1.5 text-xs">(Coming Soon)</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="w-full md:container md:mx-auto px-0 md:px-4 pb-1 md:pb-2 flex-1 min-h-0">
        <div
          className={`h-full md:rounded-lg overflow-hidden border ${
            theme === "light" ? "border-slate-200" : "border-white/10"
          }`}
        >
          {loading && (
            <div
              className={`flex items-center justify-center h-full ${theme === "light" ? "bg-slate-50" : "bg-neutral-900"}`}
            >
              <p className="text-xl font-raleway">Loading diagram...</p>
            </div>
          )}
          <iframe
            src={viewerUrl}
            className="w-full h-full border-0"
            onLoad={() => {
              setLoading(false);
            }}
            title={currentDiagram.label}
          />
        </div>
      </div>
    </div>
  );
};

export default HomelabDiagrams;
