import type { ProjectItem } from "./portfolioData";

const CUSTOM_COVERS: Record<string, { src: string; alt: string; caption: string }> = {
  videomind: {
    src: "/assets/imgs/projects/videomind.webp",
    alt: "VidioMind video intelligence and interactive summary dashboard",
    caption: "VidioMind — AI Video Summarization & Content Platform",
  },
  "hia-agent": {
    src: "/assets/imgs/projects/hia-agent-cover.jpg",
    alt: "Health Insights Agent (HIA) AI Medical Report Analyzer",
    caption: "Health Insights Agent (HIA) — AI Medical Report Analyzer",
  },
  "eco-csr": {
    src: "/assets/imgs/projects/eco-csr-cover.jpg",
    alt: "Eco-CSR Agent Autonomous AI Consultant dashboard and workflow",
    caption: "Eco-CSR Agent — Autonomous AI Consultant",
  },
  "mgc-sales": {
    src: "/assets/imgs/projects/mgc-sales-cover.jpg",
    alt: "MGC AI Sales Assistant & ML Lead Scoring Engine dashboard",
    caption: "MGC AI Sales Assistant & Lead Scoring Engine",
  },
};

export function projectVisual(project: ProjectItem) {
  if (CUSTOM_COVERS[project.id]) {
    return CUSTOM_COVERS[project.id];
  }
  return {
    src: `/assets/imgs/projects/${project.id}-cover.webp`,
    alt: project.title + " project overview",
    caption: project.title,
  };
}
