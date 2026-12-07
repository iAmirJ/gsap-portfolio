import type { ProjectItem } from "./portfolioData";

export function projectVisual(project: ProjectItem) {
  if (project.id === "videomind") return {
    src: "/assets/imgs/projects/videomind.webp",
    alt: "VidioMind video intelligence and interactive summary dashboard",
    caption: "VidioMind — supplied project visual",
  };
  return {
    src: `/assets/imgs/projects/${project.id}-cover.webp`,
    alt: project.title + " project overview",
    caption: project.title,
  };
}
