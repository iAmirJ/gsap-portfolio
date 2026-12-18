import PortfolioChat from "@/portfolio/PortfolioChat";
import { useInquiry } from "@/portfolio/useInquiry";
import PortfolioCursor from "./PortfolioCursor";
import { projectVisual } from "./projectVisual";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import PortfolioMeta from "@/seo/PortfolioMeta";
import { usePortfolioTheme } from "@/portfolio/usePortfolioTheme";
import "@/styles/portfolio.css";
import { PROFILE, PROJECTS } from "./portfolioData";
import PortfolioFooter from "./PortfolioFooter";

export default function ProjectDetailsPage() {
  const inquiry = useInquiry();
  const { id } = useParams<{ id: string }>();
  const { theme, toggleTheme } = usePortfolioTheme();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const project = PROJECTS.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="swe-shell" data-swe-theme={theme}>
        <PortfolioCursor />
      <div className="swe-bg-grid" aria-hidden="true" />
        <main className="swe-section">
          <div className="swe-container">
            <article className="swe-card">
              <h1 className="swe-section-title mb-3">Project Not Found</h1>
              <p style={{ color: "var(--swe-text-secondary)" }}>
                The requested project could not be found.
              </p>
              <Link to="/" className="swe-btn-primary mt-2">
                ← Back to Portfolio
              </Link>
            </article>
          </div>
        </main>
        <PortfolioFooter />
      </div>
    );
  }

  const otherProjects = [1, 2, 3].slice(0, PROJECTS.length - 1).map(offset => PROJECTS[(PROJECTS.indexOf(project) + offset) % PROJECTS.length]);

  return (
    <div className="swe-shell" data-swe-theme={theme}>
      <PortfolioMeta project={project} />
      <PortfolioCursor />
      <div className="swe-bg-grid" aria-hidden="true" />
      <div className="swe-ambient-glow" aria-hidden="true" />

      <header className="swe-header">
        <div className="swe-container">
          <div className="swe-nav-inner">
            <Link to="/" className="swe-brand">
              <img className="swe-brand-badge swe-brand-photo" src="/assets/imgs/aamir-avatar.jpg" alt="" width="40" height="40" />
              <span>
                {PROFILE.name}
                <span className="swe-mono" style={{ color: "var(--swe-accent-text)", marginLeft: "6px", fontSize: "0.78rem" }}>
                  // project
                </span>
              </span>
            </Link>

            <div className="swe-nav-actions">
              <button
                type="button"
                className="swe-icon-btn"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              >
                {theme === "dark" ? (
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                  </svg>
                ) : (
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                )}
              </button>
              <Link to="/" className="swe-btn-secondary" style={{ padding: "8px 12px", fontSize: "0.85rem" }}>
                ← <span className="d-none d-sm-inline">Back to </span>Portfolio
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="swe-section">
        <div className="swe-container">
          <nav aria-label="Breadcrumb" className="mb-3">
            <Link to="/">Aamir Javed’s portfolio</Link> <span aria-hidden="true"> / </span>
            <span aria-current="page">{project.title}</span>
          </nav>
          <div className="mb-4">
            <span className="swe-tag swe-tag-accent">{project.badge}</span>
          </div>

          <h1 className="swe-hero-title mb-3" style={{ fontSize: "clamp(1.8rem, 3.4vw, 2.75rem)" }}>
            {project.title}
          </h1>

          <p className="swe-hero-subtitle mb-4" style={{ maxWidth: "72ch" }}>
            {project.summary}
          </p>

          <div className="swe-modal-image mb-3" style={{ borderRadius: "20px", overflow: "hidden" }}>
            <img src={projectVisual(project).src} alt={projectVisual(project).alt} width="768" height="512" />
            <span className="swe-image-caption">{projectVisual(project).caption}</span>
          </div>
          <div className="swe-hero-actions d-flex flex-wrap gap-2 gap-sm-3 mb-5">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="swe-btn-primary">
                View Source on GitHub ↗
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="swe-btn-primary">
                Visit Live Deployment ↗
              </a>
            )}
            {project.fiverrUrl && (
              <a href={project.fiverrUrl} target="_blank" rel="noreferrer" className="swe-btn-secondary">
                Fiverr Portfolio ↗
              </a>
            )}
            {project.upworkUrl && (
              <a href={project.upworkUrl} target="_blank" rel="noreferrer" className="swe-btn-secondary">
                Upwork Portfolio ↗
              </a>
            )}
            <Link to="/#contact" className="swe-btn-secondary">
              Discuss Similar Architecture
            </Link>
          </div>



          <div className="swe-bento-2 mb-5">
            <article className="swe-card">
              <div className="swe-mono mb-2" style={{ fontSize: "0.75rem", color: "var(--swe-accent-text)" }}>
                01 // SYSTEM_ARCHITECTURE
              </div>
              <h2 className="swe-card-title mb-3">Architecture &amp; Implementation</h2>
              <p style={{ color: "var(--swe-text-secondary)", fontSize: "0.95rem", lineHeight: 1.7 }}>
                {project.architectureOverview}
              </p>
            </article>

            <article className="swe-card">
              <div className="swe-mono mb-2" style={{ fontSize: "0.75rem", color: "var(--swe-accent-text)" }}>
                02 // ENGINEERING_HIGHLIGHTS
              </div>
              <h2 className="swe-card-title mb-3">Key Deliverables &amp; Tech Stack</h2>
              <ul className="swe-exp-list mb-4">
                {project.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
              <div className="swe-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="swe-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          </div>

          <div>
            <h2 className="swe-card-title mb-3">More Projects</h2>
            <div className="swe-bento-3">
              {otherProjects.map((other) => (
                <article key={other.id} className="swe-card swe-project-card">
                  <div className="swe-project-top">
                    <span className="swe-tag swe-tag-accent">{other.badge}</span>
                  </div>
                  <h3 className="swe-card-title"><Link to={`/projects/${other.id}`}>{other.title}</Link></h3>
                  <p style={{ fontSize: "0.88rem", color: "var(--swe-text-secondary)" }}>
                    {other.summary}
                  </p>
                  <div className="swe-project-links">
                    <Link to={`/projects/${other.id}`} className="swe-project-link">
                      View Details →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </main>

      <PortfolioChat inquiry={inquiry} projectId={project.id} />
      <PortfolioFooter />
    </div>
  );
}
