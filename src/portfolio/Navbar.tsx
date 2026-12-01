import { useEffect, useRef, useState } from "react";
import { PROFILE } from "./portfolioData";

interface NavbarProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [hidden, setHidden] = useState(false);
  const header = useRef<HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let lastY = Math.max(0, window.scrollY);
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      if (mobileOpen || header.current?.querySelector(":focus-visible") || y < 100) {
        setHidden(false);
        lastY = y;
        return;
      }
      if (Math.abs(y - lastY) < 10) return;
      setHidden(y > lastY);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header ref={header} className={`swe-header${hidden && !mobileOpen ? " swe-header-hidden" : ""}`} onFocusCapture={() => setHidden(false)}>
      <div className="swe-container">
        <div className="swe-nav-inner">
          <a href="/#about" className="swe-brand" aria-label="Aamir Javed Home">
            <img className="swe-brand-badge swe-brand-photo" src="/assets/imgs/aamir-profile.jpg" alt="" width="40" height="40" />
            <span>
              {PROFILE.name}
              <span className="swe-mono" style={{ color: "var(--swe-accent-text)", marginLeft: "6px", fontSize: "0.78rem" }}>
                // dev
              </span>
            </span>
          </a>

          <nav aria-label="Primary Navigation">
            <ul className="swe-nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="swe-nav-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="swe-nav-actions">
            <button
              type="button"
              className="swe-icon-btn"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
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

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="swe-icon-btn"
              aria-label="GitHub Profile"
              title="GitHub"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>

            <a href="/#contact" className="swe-btn-primary d-none d-sm-inline-flex">
              Hire Me
            </a>

            <button
              type="button"
              className="swe-icon-btn swe-mobile-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="portfolio-mobile-menu"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M3 12h18M3 6h18M3 18h18" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="swe-mobile-drawer" id="portfolio-mobile-menu">
          <ul className="swe-mobile-drawer-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="swe-nav-link" style={{ width: "100%" }} onClick={handleNavClick}>
                  {item.label}
                </a>
              </li>
            ))}
            <li style={{ paddingTop: "8px", marginTop: "4px", borderTop: "1px solid var(--swe-border)" }}>
              <a href="/#contact" className="swe-btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={handleNavClick}>
                Hire Me
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
