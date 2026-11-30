import { EXPERIENCES } from "./portfolioData";

export default function ExperienceSection() {
  return (
    <section id="experience" className="swe-section">
      <div className="swe-container">
        <div className="swe-section-head swe-reveal">
          <div>
            <span className="swe-eyebrow">Work History</span>
            <h2 className="swe-section-title">Professional Engineering Experience</h2>
            <p className="swe-section-desc">
              Hands-on industry experience delivering production Next.js/MERN applications, FastAPI microservices, and LLM-powered automation.
            </p>
          </div>
        </div>

        <div className="swe-timeline">
          {EXPERIENCES.map((exp) => (
            <article key={`${exp.company}-${exp.role}`} className="swe-exp-card swe-reveal">
              <div>
                <div className="swe-exp-period">{exp.period}</div>
                <div className="swe-exp-company">{exp.company}</div>
                <div className="swe-exp-location">
                  {exp.location} &bull; {exp.type}
                </div>
              </div>

              <div>
                <h3 className="swe-card-title">{exp.role}</h3>
                <ul className="swe-exp-list">
                  {exp.points.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
                <div className="swe-tags">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="swe-tag swe-tag-accent">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
