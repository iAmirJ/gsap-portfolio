import { SKILL_GROUPS } from "./portfolioData";

export default function SkillsSection() {
  return (
    <section id="skills" className="swe-section">
      <div className="swe-container">
        <div className="swe-section-head swe-reveal">
          <div>
            <span className="swe-eyebrow">Tech Stack &amp; Capabilities</span>
            <h2 className="swe-section-title">Engineering Architecture Matrix</h2>
            <p className="swe-section-desc">
              End-to-end production stack spanning LLM agent orchestration, vector retrieval, scalable backend APIs, and modern React/Next.js frontends.
            </p>
          </div>
        </div>

        <div className="swe-bento-4">
          {SKILL_GROUPS.map((group) => (
            <article key={group.codeLabel} className="swe-card swe-reveal">
              <div className="swe-mono mb-2" style={{ fontSize: "0.75rem", color: "var(--swe-accent-text)" }}>
                {group.codeLabel}
              </div>
              <h3 className="swe-card-title">{group.title}</h3>
              <p className="mb-3" style={{ fontSize: "0.9rem", color: "var(--swe-text-secondary)" }}>
                {group.description}
              </p>
              <div className="swe-tags">
                {group.items.map((skill) => (
                  <span key={skill} className="swe-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
