import OdometerCounter from "@/shared/elements/OdometerCounter";

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const EXPERIENCES = [
    {
        role: "Full Stack AI Engineer",
        company: "Digxal",
        period: "Aug 2026 – Present",
        location: "Islamabad, PK",
        points: [
            "Engineered full-stack engineering projects utilizing Next.js websites and Node.js backend services, delivering scalable web platforms and robust APIs.",
            "Integrated AI and LLM-powered automation into the Jashn.pk CRM system to automatically reply to customer inquiries and streamline lead workflows.",
            "Designed and maintained backend REST APIs and full-stack dashboard modules to connect automated AI agent responses with live customer channels.",
        ],
        tags: ["Next.js", "Node.js", "Python", "FastAPI", "CRM Automation", "REST APIs"],
    },
    {
        role: "MERN Stack Intern",
        company: "10Pearls",
        period: "May 2026 – Jul 2026",
        location: "Islamabad, PK",
        points: [
            "Engineered an end-to-end full-stack Notes web application from scratch using Node.js and React.js, designing the UI, PostgreSQL database architecture, and REST APIs.",
            "Integrated automated testing, structured error handling, Pino server-side logging, and SonarQube continuous code inspection.",
            "Implemented secure state management, client-side routing, and responsive layouts using Node.js, Git, and production-level workflows.",
        ],
        tags: ["React.js", "Node.js", "Express.js", "PostgreSQL", "SonarQube", "Pino Logging"],
    },
    {
        role: "AI Engineer Intern",
        company: "Kodelix (Freelance Team)",
        period: "Jan 2026 – Apr 2026",
        location: "Remote",
        points: [
            "Built and orchestrated multi-step LLM agent workflows with LangChain and LangGraph, using conditional routing and state management to automate complex pipelines.",
            "Applied agentic workflows and AI coding assistants to rapidly prototype and validate AI-generated outputs, shortening iteration cycles.",
            "Designed and implemented backend REST APIs in Python and FastAPI to expose AI-driven agent capabilities to downstream applications.",
        ],
        tags: ["Python", "FastAPI", "LangChain", "LangGraph", "RAG Pipelines", "Vector Search"],
    },
];

export default function Section6() {
    return (
        <section className="sec-6-home-4 pt-120 pb-120 bg-neutral-50" id="experience">
            <div className="container">
                <div className="row pb-60 align-items-end">
                    <div className="col-xxl-2 col-lg-3 col-md-3">
                        <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
                            <span className="text-uppercase">
                                <span className="text-1">Work History</span>
                                <span className="text-2">Work History</span>
                            </span>
                            <i>
                                {ARROW_SVG}
                                {ARROW_SVG}
                            </i>
                        </span>
                    </div>
                    <div className="col-lg-7 col-md-6">
                        <h3 className="reveal-text mb-0">
                            Professional Experience &amp; Industry Track Record
                        </h3>
                    </div>
                    <div className="col-lg-3 col-md-3 ms-auto text-md-end text-start mt-3 mt-md-0">
                        <h1 className="fz-ds-1 fw-500 mb-0 lh-1">
                            <OdometerCounter count={3} suffix="+" />
                        </h1>
                        <h6 className="fw-500 mb-0 text-muted">
                            Engineering Roles &amp; Fellowships
                        </h6>
                    </div>
                </div>

                <div className="row g-4">
                    {EXPERIENCES.map((exp, index) => (
                        <div key={index} className="col-lg-4 col-md-6 col-12">
                            <div className="p-4 p-lg-5 rounded-4 bg-white border border-100 h-100 d-flex flex-column justify-content-between shadow-sm">
                                <div>
                                    <div className="d-flex align-items-center justify-content-between mb-3">
                                        <span className="badge bg-neutral-900 text-white px-3 py-2 rounded-pill fz-font-xs">
                                            {exp.period}
                                        </span>
                                        <span className="fz-font-xs text-muted fw-600">{exp.location}</span>
                                    </div>
                                    <h5 className="fw-700 text-dark mb-1">{exp.role}</h5>
                                    <h6 className="text-primary fw-600 mb-3">{exp.company}</h6>
                                    <ul className="list-unstyled ps-0 mb-4">
                                        {exp.points.map((pt, pIdx) => (
                                            <li key={pIdx} className="d-flex align-items-start gap-2 mb-2 fz-font-sm text-secondary">
                                                <span className="text-dark fw-bold">&bull;</span>
                                                <span>{pt}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="d-flex flex-wrap gap-1 pt-3 border-top border-100">
                                    {exp.tags.map((t) => (
                                        <span key={t} className="badge bg-neutral-100 text-dark fz-font-xs fw-500">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
