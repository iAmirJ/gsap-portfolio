import { FormEvent, useState } from "react";
import type { Inquiry } from "./useInquiry";
import { PROFILE } from "./portfolioData";

export default function ContactSection({ inquiry }: { inquiry: Inquiry }) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { draft: { name, email, subject, message }, status, errorMsg, reset: resetForm } = inquiry;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // clipboard unavailable
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void inquiry.send();
  };

  return (
    <section id="contact" className="swe-section">
      <div className="swe-container">
        <div className="swe-section-head swe-reveal">
          <div>
            <span className="swe-eyebrow">Get In Touch</span>
            <h2 className="swe-section-title">Let&apos;s Build Something Exceptional</h2>
            <p className="swe-section-desc">
              Open for Full-Time Software Engineering, AI/ML Engineering roles, remote contracts, and technical collaborations.
            </p>
          </div>
        </div>

        <div className="swe-bento-2">
          <article className="swe-card swe-reveal d-flex flex-column justify-content-between gap-4">
            <div>
              <h3 className="swe-card-title mb-3">Direct Contact Channels</h3>

              <div className="d-flex flex-column gap-3">
                <div
                  className="p-3 rounded-3 d-flex flex-wrap align-items-center justify-content-between gap-2"
                  style={{ border: "1px solid var(--swe-border)", background: "var(--swe-bg-elevated)" }}
                >
                  <div>
                    <div className="swe-mono" style={{ fontSize: "0.72rem", color: "var(--swe-text-muted)" }}>
                      EMAIL
                    </div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      style={{ color: "var(--swe-text-primary)", fontWeight: 600, textDecoration: "none" }}
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button type="button" onClick={handleCopyEmail} className="swe-filter-btn">
                    {copiedEmail ? "Copied!" : "Copy"}
                  </button>
                </div>

                <div
                  className="p-3 rounded-3"
                  style={{ border: "1px solid var(--swe-border)", background: "var(--swe-bg-elevated)" }}
                >
                  <div className="swe-mono" style={{ fontSize: "0.72rem", color: "var(--swe-text-muted)" }}>
                    PHONE / WHATSAPP
                  </div>
                  <a
                    href={PROFILE.phoneHref}
                    style={{ color: "var(--swe-text-primary)", fontWeight: 600, textDecoration: "none" }}
                  >
                    {PROFILE.phone}
                  </a>
                </div>

                <div
                  className="p-3 rounded-3"
                  style={{ border: "1px solid var(--swe-border)", background: "var(--swe-bg-elevated)" }}
                >
                  <div className="swe-mono" style={{ fontSize: "0.72rem", color: "var(--swe-text-muted)" }}>
                    LOCATION
                  </div>
                  <div style={{ color: "var(--swe-text-primary)", fontWeight: 600 }}>
                    {PROFILE.location} ({PROFILE.availability})
                  </div>
                </div>
              </div>
            </div>

            <div className="d-flex flex-wrap gap-2">
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="swe-btn-secondary">
                GitHub ↗
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="swe-btn-secondary">
                LinkedIn ↗
              </a>
              <a href={PROFILE.fiverr} target="_blank" rel="noreferrer" className="swe-btn-secondary">
                Fiverr ↗
              </a>
              <a href={PROFILE.upwork} target="_blank" rel="noreferrer" className="swe-btn-secondary">
                Upwork ↗
              </a>
            </div>
          </article>

          <article className="swe-card swe-reveal">
            <h3 className="swe-card-title mb-3">Send a Direct Message</h3>

            {status === "sent" ? (
              <div
                role="status"
                className="p-4 rounded-3"
                style={{
                  border: "1px solid var(--swe-accent)",
                  background: "var(--swe-accent-soft)",
                  color: "var(--swe-text-primary)",
                }}
              >
                <div className="fw-700 mb-1">Inquiry submitted</div>
                <p className="mb-3" style={{ fontSize: "0.9rem", color: "var(--swe-text-secondary)" }}>
                  Thanks {name}! Your inquiry was submitted. I can reply directly to {email}.
                </p>
                <button type="button" className="swe-btn-secondary" onClick={resetForm}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
                {status === "error" && (
                  <div
                    role="alert"
                    className="p-3 rounded-3"
                    style={{
                      border: "1px solid #ef4444",
                      background: "rgba(239, 68, 68, 0.12)",
                      color: "var(--swe-text-primary)",
                      fontSize: "0.88rem",
                    }}
                  >
                    <div className="fw-600 mb-1">Delivery issue: {errorMsg}</div>
                    <a
                      href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(subject || "Portfolio Inquiry")}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`}
                      style={{ color: "var(--swe-accent-text)", fontWeight: 600 }}
                    >
                      Open in Email App Instead ↗
                    </a>
                  </div>
                )}

                <div>
                  <label htmlFor="swe-name" className="swe-label">
                    Your Name
                  </label>
                  <input
                    id="swe-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => inquiry.update({ name: e.target.value })}
                    placeholder="e.g. Sarah Khan"
                    className="swe-input"
                  />
                </div>

                <div>
                  <label htmlFor="swe-email" className="swe-label">
                    Email Address
                  </label>
                  <input
                    id="swe-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => inquiry.update({ email: e.target.value })}
                    placeholder="you@company.com"
                    className="swe-input"
                  />
                </div>

                <div>
                  <label htmlFor="swe-subject" className="swe-label">
                    Subject / Role
                  </label>
                  <input
                    id="swe-subject"
                    name="subject"
                    type="text"
                    value={subject}
                    onChange={(e) => inquiry.update({ subject: e.target.value })}
                    placeholder="AI/ML Engineer or Full-Stack Role"
                    className="swe-input"
                  />
                </div>

                <div>
                  <label htmlFor="swe-message" className="swe-label">
                    Message
                  </label>
                  <textarea
                    id="swe-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => inquiry.update({ message: e.target.value })}
                    placeholder="Tell me about the role, project, or collaboration..."
                    className="swe-input"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="swe-btn-primary justify-content-center mt-1"
                >
                  {status === "sending" ? "Sending Message..." : "Send Message"}
                </button>
              </form>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}
