import { useState } from "react";

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

export default function Section8() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const mailtoUrl = `mailto:amirjaved1925@gmail.com?subject=${encodeURIComponent(
            subject || `Project Inquiry from ${name}`
        )}&body=${encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        )}`;
        window.open(mailtoUrl, "_blank");
        setSubmitted(true);
    };

    return (
        <section className="home-4-section-8 bg-neutral-0 pt-100 pb-100" id="contact">
            <div className="container">
                <div className="row g-5 align-items-start">
                    <div className="col-lg-5">
                        <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
                            <span className="text-uppercase">
                                <span className="text-1">GET IN TOUCH</span>
                                <span className="text-2">GET IN TOUCH</span>
                            </span>
                            <i>
                                {ARROW_SVG}
                                {ARROW_SVG}
                            </i>
                        </span>
                        <h2 className="alt-section-title lh-1 neutral-900 fw-700 mb-30 reveal-text mb-0">
                            Let&apos;s Build Something Exceptional Together
                        </h2>
                        <p className="fz-font-lg neutral-600 mb-40">
                            Open for <strong>Full-Time Software / AI Engineering Roles</strong>, contract positions, and technical consultations. Reach out directly or send a message below.
                        </p>

                        <div className="d-flex flex-column gap-3 pt-2">
                            <div className="p-3 rounded-3 bg-neutral-50 border border-100 d-flex align-items-center gap-3">
                                <div className="size-40 rounded-circle bg-neutral-900 text-white d-flex align-items-center justify-content-center fw-bold">
                                    @
                                </div>
                                <div>
                                    <span className="fz-font-xs text-muted d-block">Email</span>
                                    <a href="mailto:amirjaved1925@gmail.com" className="fw-600 text-dark text-decoration-none">
                                        amirjaved1925@gmail.com
                                    </a>
                                </div>
                            </div>

                            <div className="p-3 rounded-3 bg-neutral-50 border border-100 d-flex align-items-center gap-3">
                                <div className="size-40 rounded-circle bg-neutral-900 text-white d-flex align-items-center justify-content-center fw-bold">
                                    #
                                </div>
                                <div>
                                    <span className="fz-font-xs text-muted d-block">Phone / WhatsApp</span>
                                    <a href="tel:+923051925331" className="fw-600 text-dark text-decoration-none">
                                        +92 305 1925331
                                    </a>
                                </div>
                            </div>

                            <div className="p-3 rounded-3 bg-neutral-50 border border-100 d-flex align-items-center gap-3">
                                <div className="size-40 rounded-circle bg-neutral-900 text-white d-flex align-items-center justify-content-center fw-bold">
                                    📍
                                </div>
                                <div>
                                    <span className="fz-font-xs text-muted d-block">Location</span>
                                    <span className="fw-600 text-dark">
                                        Islamabad, Pakistan &bull; Open to Relocate / Remote
                                    </span>
                                </div>
                            </div>

                            <div className="d-flex align-items-center gap-3 pt-2">
                                <a
                                    href="https://github.com/iAmirJ"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="px-4 py-2 rounded-pill bg-dark text-white fw-600 fz-font-sm text-decoration-none"
                                >
                                    GitHub Profile ↗
                                </a>
                                <a
                                    href="https://linkedin.com/in/iAmirJ"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="px-4 py-2 rounded-pill bg-primary text-white fw-600 fz-font-sm text-decoration-none"
                                >
                                    LinkedIn Profile ↗
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-7">
                        <div className="p-4 p-lg-5 rounded-4 bg-neutral-50 border border-100 shadow-sm">
                            <h4 className="fw-700 mb-2">Send a Direct Message</h4>
                            <p className="text-muted fz-font-sm mb-4">
                                Fill in the details and I will reply within 12–24 hours.
                            </p>

                            {submitted ? (
                                <div className="alert alert-success p-4 rounded-3" role="alert">
                                    <h5 className="alert-heading fw-bold">Thank you for reaching out!</h5>
                                    <p className="mb-0">
                                        Your mail client has been opened with your inquiry. You can also directly reach me at <a href="mailto:amirjaved1925@gmail.com" className="fw-bold text-success">amirjaved1925@gmail.com</a>.
                                    </p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="row g-3">
                                    <div className="col-md-6">
                                        <label className="form-label fw-600 fz-font-sm text-dark">Your Name</label>
                                        <input
                                            type="text"
                                            className="form-control py-3 px-3 rounded-3 border-100"
                                            placeholder="e.g. John Doe"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-600 fz-font-sm text-dark">Email Address</label>
                                        <input
                                            type="email"
                                            className="form-control py-3 px-3 rounded-3 border-100"
                                            placeholder="you@company.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label fw-600 fz-font-sm text-dark">Subject / Project Role</label>
                                        <input
                                            type="text"
                                            className="form-control py-3 px-3 rounded-3 border-100"
                                            placeholder="e.g. Full-Time AI Engineer Opportunity / RAG Project"
                                            value={subject}
                                            onChange={(e) => setSubject(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label fw-600 fz-font-sm text-dark">Message</label>
                                        <textarea
                                            rows={5}
                                            className="form-control py-3 px-3 rounded-3 border-100"
                                            placeholder="Describe your requirements, timeline, or team context..."
                                            value={message}
                                            onChange={(e) => setMessage(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="col-12 pt-2">
                                        <button type="submit" className="at-btn text-white w-100 rounded-3 py-3">
                                            <span>
                                                <span className="text-1">SEND MESSAGE VIA EMAIL</span>
                                                <span className="text-2">SEND MESSAGE VIA EMAIL</span>
                                            </span>
                                            <i>
                                                {ARROW_SVG}
                                                {ARROW_SVG}
                                            </i>
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
