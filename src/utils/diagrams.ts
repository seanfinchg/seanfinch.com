import { projects } from "../data/projects";

export const homelab = projects.find((p) => p.title.toLowerCase().includes("homelab"));

/** The diagrams.net viewer for a .drawio file in public/diagrams/. */
export const diagramViewerUrl = (file: string, dark: boolean): string => {
  const source = encodeURIComponent(`${window.location.origin}/diagrams/${file}`);
  return `https://viewer.diagrams.net/?tags=%7B%7D&highlight=0000ff&edit=_blank&layers=1&nav=1&title=${encodeURIComponent(
    file,
  )}&url=${source}${dark ? "&dark=1" : ""}`;
};
