import { PROFILE } from "./portfolioData";

export default function PortfolioFooter() {
  return (
    <footer className="swe-footer">
      <div className="swe-container">
        <div className="swe-footer-inner">
          <div>
            <span className="swe-mono fw-600" style={{ color: "var(--swe-text-primary)" }}>
              {PROFILE.name}
            </span>{" "}
            &copy; {new Date().getFullYear()} &bull; {PROFILE.role}
          </div>

          <div className="d-flex flex-wrap align-items-center gap-3">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" style={{ color: "var(--swe-text-secondary)", textDecoration: "none" }}>
              GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" style={{ color: "var(--swe-text-secondary)", textDecoration: "none" }}>
              LinkedIn
            </a>
            <a href={PROFILE.fiverr} target="_blank" rel="noreferrer" style={{ color: "var(--swe-text-secondary)", textDecoration: "none" }}>
              Fiverr
            </a>
            <a href={PROFILE.upwork} target="_blank" rel="noreferrer" style={{ color: "var(--swe-text-secondary)", textDecoration: "none" }}>
              Upwork
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
