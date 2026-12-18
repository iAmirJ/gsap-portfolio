import { projectVisual } from "./projectVisual";
import { useEffect, useState } from "react";
import ProjectModal from "./ProjectModal";
import { PROJECTS, ProjectCategory, ProjectItem } from "./portfolioData";

type FilterValue = "all" | ProjectCategory;

const FILTERS: { label: string; value: FilterValue }[] = [
  { label: "All Projects", value: "all" },
  { label: "AI / GenAI & RAG", value: "ai" },
  { label: "Full-Stack / MERN", value: "fullstack" },
];

export default function ProjectsSection() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 768px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [filter, setFilter] = useState<FilterValue>("all");
  const [showMore, setShowMore] = useState(false);

  const filtered =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const previewProjects = isMobile
    ? filtered.slice(0, 3)
    : filter === "all" ? filtered.filter((p) => !p.isExtra) : filtered;
  const visibleProjects = showMore ? filtered : previewProjects;
  const extraCount = filtered.length - previewProjects.length;

  return (
    <section id="projects" className="swe-section">
      <div className="swe-container">
        <div className="swe-section-head swe-reveal">
          <div>
            <span className="swe-eyebrow">Featured Repositories &amp; Live Systems</span>
            <h2 className="swe-section-title">Selected Engineering Projects</h2>
            <p className="swe-section-desc">
              Production web platforms, grounded RAG pipelines, and autonomous agent workflows. Click any project to inspect its full architecture.
            </p>
          </div>

          <div className="swe-filter-bar" role="group" aria-label="Filter projects by category">
            {FILTERS.map((item) => (
              <button
                key={item.value}
                type="button"
                className="swe-filter-btn"
                aria-pressed={filter === item.value}
                onClick={() => { setFilter(item.value); setShowMore(false); }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="swe-bento-3">
          {visibleProjects.map((project) => (
            <article key={project.id} className="swe-card swe-project-card swe-reveal">
              <button type="button" className="swe-project-cover" onClick={() => setSelected(project)} aria-label={`View ${project.title}`}>
                <img src={projectVisual(project).src} alt={projectVisual(project).alt} loading="lazy" width="768" height="512" />
                <span>Explore Project ↗</span>
              </button>
              <div className="swe-project-top">
                <span className="swe-tag swe-tag-accent">{project.badge}</span>
              </div>

              <h3 className="swe-card-title">
                <a className="swe-project-title-btn" href={`/projects/${project.id}`}
                  onClick={(event) => {
                    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                    event.preventDefault();
                    setSelected(project);
                  }}>
                  {project.title}
                </a>
              </h3>

              <p className="mb-3" style={{ fontSize: "0.9rem", color: "var(--swe-text-secondary)" }}>
                {project.summary}
              </p>

              <div className="swe-tags mb-3">
                {project.tags.map((tag) => (
                  <span key={tag} className="swe-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="swe-project-links justify-content-between align-items-center" style={{ flexWrap: "wrap", gap: "8px 12px" }}>
                <button type="button" className="swe-project-link swe-project-title-btn" onClick={() => setSelected(project)}>
                  View Details →
                </button>
                <div className="d-flex flex-wrap align-items-center gap-2 gap-sm-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="swe-project-link"
                    >
                      GitHub ↗
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="swe-project-link"
                    >
                      Live Site ↗
                    </a>
                  )}
                  {project.fiverrUrl && (
                    <a
                      href={project.fiverrUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="swe-project-link"
                    >
                      Fiverr ↗
                    </a>
                  )}
                  {project.upworkUrl && (
                    <a
                      href={project.upworkUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="swe-project-link"
                    >
                      Upwork ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {extraCount > 0 && (
          <div className="d-flex justify-content-center mt-4 pt-2">
            <button
              type="button"
              className="swe-btn-secondary"
              onClick={() => setShowMore((prev) => !prev)}
            >
              {showMore ? "Show Fewer Projects ↑" : `Show More Projects (+${extraCount}) ↓`}
            </button>
          </div>
        )}
      </div>
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
