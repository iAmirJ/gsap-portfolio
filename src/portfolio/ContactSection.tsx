import { FormEvent, useState } from "react";
import { PROFILE } from "./portfolioData";

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // clipboard unavailable
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setStatus("sending");
    setErrorMsg("");

    try {
      // 1. Send to Vercel Serverless Function (/api/contact)
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim() || "Portfolio Inquiry",
          message: message.trim(),
        }),
      });

      // If /api/contact is available (e.g. deployed on Vercel)
      if (response.ok) {
        const data = (await response.json().catch(() => null)) as { success?: boolean; delivered?: boolean; message?: string } | null;
        if (data?.success === true && data?.delivered !== false) {
          setStatus("sent");
          return;
        }
      }

      // 2. If running locally on Vite dev server (404) or /api/contact is not configured yet (503), fallback to email relay
      if (response.status === 404 || response.status === 503 || !response.ok) {
        const relayResp = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            _replyto: email.trim(),
            _subject: subject.trim()
              ? `[Portfolio] ${subject.trim()} — from ${name.trim()}`
              : `[Portfolio] New Inquiry from ${name.trim()}`,
            message: message.trim(),
          }),
        });

        const relayData = await relayResp.json().catch(() => null);
        if (relayResp.ok && relayData?.success !== "false") {
          setStatus("sent");
          return;
        }
      }

      throw new Error("Could not send directly right now. Please use the email app button below.");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Could not send directly right now. You can use the email button below.",
      );
    }
  };

  const resetForm = () => {
    setStatus("idle");
    setErrorMsg("");
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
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
                <div className="fw-700 mb-1">Email Sent Successfully!</div>
                <p className="mb-3" style={{ fontSize: "0.9rem", color: "var(--swe-text-secondary)" }}>
                  Thanks {name}! Your message has been delivered directly to {PROFILE.email}. I&apos;ll get back to you soon.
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
                    onChange={(e) => setName(e.target.value)}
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
                    onChange={(e) => setEmail(e.target.value)}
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
                    onChange={(e) => setSubject(e.target.value)}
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
                    onChange={(e) => setMessage(e.target.value)}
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
