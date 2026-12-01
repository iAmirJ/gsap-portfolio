import type { ProjectItem } from "./portfolioData";

export function projectVisual(project: ProjectItem) {
  if (project.id === "videomind") return {
    src: "/assets/imgs/projects/videomind.webp",
    alt: "VidioMind video intelligence and interactive summary dashboard",
    caption: "VidioMind — supplied project visual",
  };
  if (project.id === "jashn-pk") return {
    src: "/assets/imgs/projects/jashn-pk.webp",
    alt: "Palace hall image from Jashn.pk",
    caption: "Image from Jashn.pk",
  };
  return {
    src: `/assets/imgs/projects/${project.id}.svg`,
    alt: `Workflow overview for ${project.title}`,
    caption: "Project workflow overview",
  };
}
