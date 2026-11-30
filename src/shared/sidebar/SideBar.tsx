import { Link } from "react-router-dom";
import { OffcanvasMenuMount } from "@/shared/mobile-menu/MobileMenuCloneContext";
import MenuClone from "@/shared/mobile-menu/MenuClone";

interface SideBarProps {
  open: boolean;
  hamburgerOpen: boolean;
  onClose: () => void;
}

const AVATARS = ["avatar-10", "avatar-11", "avatar-12", "avatar-13", "avatar-14"] as const;

function CloseIconSvg() {
  return (
    <svg width="37" height="38" viewBox="0 0 37 38" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M9.19141 9.80762L27.5762 28.1924"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.19141 28.1924L27.5762 9.80761"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/iAmirJ",
    ariaLabel: "GitHub",
    path: "M9 0C4.029 0 0 4.029 0 9c0 3.977 2.579 7.351 6.153 8.543.45.083.615-.195.615-.433 0-.214-.008-.782-.012-1.535-2.504.544-3.032-1.207-3.032-1.207-.409-1.04-1-1.317-1-1.317-.818-.559.062-.548.062-.548.905.064 1.381.93 1.381.93.804 1.377 2.109.98 2.624.749.082-.582.315-.98.572-1.205-1.999-.228-4.1-.999-4.1-4.449 0-.983.351-1.787.927-2.417-.093-.228-.402-1.144.088-2.383 0 0 .756-.242 2.477.923A8.636 8.636 0 019 4.671c.767.004 1.54.104 2.264.304 1.72-1.165 2.474-.923 2.474-.923.492 1.239.183 2.155.09 2.383.578.63.926 1.434.926 2.417 0 3.459-2.104 4.218-4.109 4.441.324.279.613.829.613 1.671 0 1.206-.011 2.179-.011 2.475 0 .241.162.522.62.433C15.424 16.348 18 12.975 18 9c0-4.971-4.029-9-9-9z",
    viewBox: "0 0 18 18",
    h: 18,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/iAmirJ",
    ariaLabel: "LinkedIn",
    path: "M4.02 2.01A2.01 2.01 0 110 2.01a2.01 2.01 0 014.02 0zM.42 5.92h3.18V18H.42V5.92zM6.02 5.92h3.05v1.65h.04c.42-.8 1.46-1.65 3.01-1.65 3.22 0 3.82 2.12 3.82 4.88V18h-3.18v-6.36c0-1.52-.03-3.47-2.11-3.47-2.12 0-2.44 1.65-2.44 3.36V18H6.02V5.92z",
    viewBox: "0 0 18 18",
    h: 18,
  },
] satisfies { label: string; href: string; ariaLabel: string; path: string; viewBox?: string; h?: number }[];

function SocialGrid() {
  return (
    <ul className="at-offcanvas-social__grid">
      {socialLinks.map((item) => (
        <li key={item.label}>
          <a
            href={item.href}
            className="at-offcanvas-social__link"
            aria-label={item.ariaLabel}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height={item.h ?? 18}
              viewBox={item.viewBox ?? "0 0 18 18"}
              fill="none"
              aria-hidden="true"
            >
              <path fillRule="evenodd" clipRule="evenodd" d={item.path} fill="currentColor" />
            </svg>
            <span>{item.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function SideBar({ open, hamburgerOpen, onClose }: SideBarProps) {
  const isAnyOpen = open || hamburgerOpen;

  return (
    <OffcanvasMenuMount>
      <MenuClone />
      {/* Overlay */}
      <div
        className={`body-overlay sidebar-overlay ${isAnyOpen ? "apply" : ""}`}
        aria-hidden={!isAnyOpen}
        onClick={onClose}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
        role="button"
        tabIndex={0}
        aria-label="Close sidebar"
      />

      {/* at-offcanvas-area */}
      <div className="at-offcanvas-area" aria-hidden={!open}>
        <div className={`at-offcanvas ${open ? "opened" : ""}`}>
          <div className="at-offcanvas-top d-flex align-items-center justify-content-between">
            <div className="at-offcanvas-logo">
              <Link to="/" className="text-decoration-none d-inline-flex align-items-center gap-2">
                <div className="d-inline-flex align-items-center justify-content-center bg-dark text-white rounded-3 fw-bold fz-18" style={{ width: 36, height: 36 }}>
                  AJ
                </div>
                <h5 className="fw-700 fz-20 mb-0">AAMIR JAVED</h5>
              </Link>
            </div>
            <div className="at-offcanvas-close-btn">
              <button type="button" className="close-btn close-sidebar" aria-label="Close" onClick={onClose}>
                <CloseIconSvg />
              </button>
            </div>
          </div>

          <div className="at-offcanvas-content d-none d-xl-block">
            <h3 className="at-offcanvas-title">Hello!</h3>
            <p className="fz-font-lg">
              I&apos;m <strong>Aamir Javed</strong> — an AI/ML &amp; Full Stack Software Engineer specializing in Production RAG Pipelines, Vector Search, LangGraph Agents, FastAPI, and scalable React/Next.js platforms.
            </p>
          </div>

          <div className="at-offcanvas-menu d-xl-none pb-50">
            <nav />
          </div>

          <div className="at-offcanvas-contact">
            <h5 className="at-offcanvas-title sm">Contact Info</h5>
            <ul>
              <li>
                <a className="fz-font-lg" href="tel:+923051925331">
                  +92 305 1925331
                </a>
              </li>
              <li>
                <a className="fz-font-lg" href="mailto:amirjaved1925@gmail.com">
                  amirjaved1925@gmail.com
                </a>
              </li>
              <li>
                <span className="fz-font-lg text-white">
                  Islamabad, Pakistan <br />
                  (Open to Relocate)
                </span>
              </li>
            </ul>
          </div>

          <div className="at-offcanvas-social">
            <h3 className="at-offcanvas-title sm">Follow Us</h3>
            <SocialGrid />
          </div>
        </div>
      </div>

      {/* at-offcanvas-2-area */}
      <div className={`at-offcanvas-2-area ${hamburgerOpen ? "menu-open" : ""}`} aria-hidden={!hamburgerOpen}>
        <div className="offcanvas-bg" />
        <div className="at-offcanvas-2-wrapper offcanvas-menu sidebar-left">
          <div className="at-offcanvas-2-left">
            <div className="at-header-logo d-flex justify-content-between align-items-center mb-50">
              <Link to="/" className="text-decoration-none d-inline-flex align-items-center gap-2">
                <div className="d-inline-flex align-items-center justify-content-center bg-dark text-white rounded-3 fw-bold fz-18" style={{ width: 36, height: 36 }}>
                  AJ
                </div>
                <h5 className="fw-700 fz-20 mb-0">AAMIR JAVED</h5>
              </Link>
              <span className="hamburger-close-btn close-sidebar" role="button" tabIndex={0} aria-label="Close" onClick={onClose}>
                <CloseIconSvg />
              </span>
            </div>

            <div className="at-offcanvas-menu counter-row">
              <nav />
            </div>

            <div className="at-offcanvas-social">
              <SocialGrid />
            </div>

            <span
              className="hamburger-close-btn hamburger-mobile-close-btn close-sidebar d-md-none"
              role="button"
              tabIndex={0}
              aria-label="Close"
              onClick={onClose}
            >
              CLOSE
            </span>
          </div>
        </div>
      </div>
    </OffcanvasMenuMount>
  );
}

