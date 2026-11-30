import { CERTIFICATIONS } from "./portfolioData";

export default function CredentialsSection() {
  return (
    <section id="credentials" className="swe-section">
      <div className="swe-container">
        <div className="swe-section-head swe-reveal">
          <div>
            <span className="swe-eyebrow">Education, Certifications &amp; Endorsements</span>
            <h2 className="swe-section-title">Verified Engineering Credentials</h2>
          </div>
        </div>

        <div className="swe-bento-2">
          {/* Education + Mentor Endorsement */}
          <div className="d-flex flex-column gap-4">
            <article className="swe-card swe-reveal">
              <div className="swe-mono mb-2" style={{ fontSize: "0.75rem", color: "var(--swe-accent-text)" }}>
                ACADEMIC DEGREE
              </div>
              <h3 className="swe-card-title">BS in Software Engineering</h3>
              <p className="mb-2" style={{ fontSize: "0.92rem", color: "var(--swe-text-secondary)" }}>
                PMAS-Arid Agriculture University, Rawalpindi
              </p>
              <span className="swe-tag">Oct 2022 – May 2026 &bull; 16 Years of Education</span>
            </article>

            <article className="swe-card swe-reveal">
              <div className="swe-mono mb-2" style={{ fontSize: "0.75rem", color: "var(--swe-accent-text)" }}>
                MENTOR FEEDBACK &bull; 10PEARLS COHORT 9
              </div>
              <blockquote
                className="mb-3"
                style={{
                  fontSize: "0.98rem",
                  color: "var(--swe-text-primary)",
                  lineHeight: 1.65,
                  borderLeft: "3px solid var(--swe-accent)",
                  paddingLeft: "14px",
                  margin: 0,
                }}
              >
                &ldquo;Aamir consistently delivered clean, production-ready code with exceptional attention to architecture. His full-stack MERN implementation and REST APIs were among the most robust I&apos;ve seen from an intern — modular, thoroughly tested with SonarQube quality standards, and built for scale.&rdquo;
              </blockquote>
              <div style={{ fontSize: "0.84rem", color: "var(--swe-text-muted)" }}>
                10Pearls Shine Fellowship — Cohort 9 (MERN Stack) &bull; Islamabad, PK
              </div>
            </article>
          </div>

          {/* Certifications List */}
          <article className="swe-card swe-reveal d-flex flex-column justify-content-between">
            <div>
              <div className="swe-mono mb-2" style={{ fontSize: "0.75rem", color: "var(--swe-accent-text)" }}>
                CERTIFICATIONS
              </div>
              <h3 className="swe-card-title mb-3">Specializations &amp; Verified Skills</h3>

              <div className="d-flex flex-column gap-3">
                {CERTIFICATIONS.map((cert) => (
                  <a
                    key={cert.title}
                    href={cert.url}
                    target="_blank"
                    rel="noreferrer"
                    className="d-flex align-items-center justify-content-between gap-3 p-3 rounded-3 text-decoration-none"
                    style={{
                      border: "1px solid var(--swe-border)",
                      background: "var(--swe-bg-elevated)",
                      color: "var(--swe-text-primary)",
                    }}
                  >
                    <div>
                      <div className="fw-600" style={{ fontSize: "0.94rem" }}>
                        {cert.title}
                      </div>
                      <div style={{ fontSize: "0.82rem", color: "var(--swe-text-muted)" }}>
                        {cert.issuer}
                      </div>
                    </div>
                    <span className="swe-tag swe-tag-accent text-nowrap">{cert.type} ↗</span>
                  </a>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
