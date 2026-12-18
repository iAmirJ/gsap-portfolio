import { projectVisual } from "./projectVisual";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { ProjectItem } from "./portfolioData";

export default function ProjectModal({ project, onClose }: { project: ProjectItem; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current;
    const previousFocus = document.activeElement as HTMLElement | null;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    el?.showModal();
    return () => {
      el?.close();
      document.body.style.overflow = oldOverflow;
      previousFocus?.focus();
    };
  }, []);

  return createPortal(
    <dialog ref={dialog} className="swe-project-modal" aria-labelledby="project-modal-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="swe-modal-content">
        <button type="button" className="swe-modal-close" onClick={onClose} aria-label="Close project" autoFocus><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
        <div className="swe-modal-image">
          <img src={projectVisual(project).src} alt={projectVisual(project).alt} width="768" height="512" />
          <span className="swe-image-caption">{projectVisual(project).caption}</span>
        </div>
        <div className="swe-modal-actions">
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="swe-btn-primary">Live Deployment ↗</a>}
          {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="swe-btn-secondary">Source Code ↗</a>}
          {project.fiverrUrl && <a href={project.fiverrUrl} target="_blank" rel="noopener noreferrer" className="swe-btn-secondary">Fiverr ↗</a>}
          {project.upworkUrl && <a href={project.upworkUrl} target="_blank" rel="noopener noreferrer" className="swe-btn-secondary">Upwork ↗</a>}
        </div>
        <div className="swe-modal-heading">
          <span className="swe-eyebrow">{project.badge}</span>
          <h2 id="project-modal-title">{project.title}</h2>
        </div>
        <div className="swe-modal-grid">
          <div>
            <h3>About the Project</h3>
            <p>{project.summary}</p>
            <h3>Architecture &amp; Approach</h3>
            <p>{project.architectureOverview}</p>
            <h3>Key Highlights</h3>
            <ul>{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <aside>
            <a href={`/projects/${project.id}`} className="swe-project-link">Open project page ↗</a>
            <h3>Tech Stack</h3>
            <div className="swe-tags">{project.tags.map((tag) => <span className="swe-tag" key={tag}>{tag}</span>)}</div>
          </aside>
        </div>
      </div>
    </dialog>, document.querySelector(".swe-shell") || document.body
  );
}