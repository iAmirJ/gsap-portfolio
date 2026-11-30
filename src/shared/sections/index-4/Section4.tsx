import { Link } from "react-router-dom";
import PortfolioCard3 from "@/shared/cards/PortfolioCard3";
import OdometerCounter from "@/shared/elements/OdometerCounter";
import RevealText from "@/shared/effects/RevealText";

// Home 4 Section 4 - Case Studies + Award + Trusted by

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const ARROW_CIRCLE = (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="15" viewBox="0 0 16 15" fill="none">
        <path
            d="M0.0001297 8.99993L0 3.00407e-05L2 0L2.0001 6.99993L12.1719 7.00003L8.22224 3.05027L9.63644 1.63606L16.0003 8.00003L9.63644 14.364L8.22224 12.9497L12.1719 9.00003L0.0001297 8.99993Z"
            fill="currentColor"
        />
    </svg>
);

const PLUS_ICON = (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

const PLAY_ICON = (
    <svg xmlns="http://www.w3.org/2000/svg" width="35" height="44" viewBox="0 0 35 44" fill="none">
        <path
            d="M6.40193e-06 5.72002V38.28C6.40193e-06 40.7629 2.76819 42.2714 4.90001 40.92L30.8 24.64C31.2534 24.3566 31.6269 23.9644 31.8858 23.5001C32.1446 23.0358 32.2803 22.5144 32.2803 21.9843C32.2803 21.4543 32.1446 20.9328 31.8858 20.4685C31.6269 20.0042 31.2534 19.612 30.8 19.3286L4.90001 3.08002C4.42009 2.77341 3.86529 2.60044 3.29413 2.57934C2.72298 2.55824 2.15665 2.6898 1.65488 2.96014C1.15312 3.23048 0.734523 3.62957 0.443259 4.11532C0.151995 4.60107 -0.00114111 5.15546 6.40193e-06 5.72002Z"
            fill="#FEFEFE"
        />
    </svg>
);

const DIAMOND_ICON = (
    <svg xmlns="http://www.w3.org/2000/svg" width="83" height="83" viewBox="0 0 83 83" fill="none">
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M41.5 0H0L41.5 41.5H0L41.5 83H83L41.5 41.5H83L41.5 0Z"
            fill="currentColor"
        />
    </svg>
);

const FEATURED_TAGS = [
    "React.js",
    "Python",
    "FastAPI",
    "RAG",
    "LLM APIs",
    "Vector DB",
];

const PORTFOLIO_CARDS = [
    {
        classList: "col-lg-6",
        link: "https://github.com/iAmirJ/mgc-sales-assistant",
        img: "/assets/imgs/pages/img-87.webp",
        title: "MGC Sales Assistant & Lead Scoring",
        category: "Conversational AI & Lead Scoring",
        metricPrefix: "+",
        metricValue: "35",
        metricLabel: "Lead Scoring Precision",
        tags: ["Python", "Scikit-Learn", "PostgreSQL", "RAG", "Streamlit"],
    },
    {
        classList: "col-lg-6",
        link: "https://jashn.pk/",
        img: "/assets/imgs/pages/img-88.webp",
        title: "Jashn.pk Event Planning & CRM",
        category: "Full-Stack Web Platform",
        metricPrefix: "+",
        metricValue: "50",
        metricLabel: "CRM Automation",
        tags: ["Next.js", "JavaScript", "REST APIs", "Vercel", "CRM"],
    },
    {
        classList: "col-lg-6",
        link: "https://github.com/iAmirJ/eco-csr-agent",
        img: "/assets/imgs/pages/img-76.webp",
        title: "Eco-CSR Agent (Autonomous Consultant)",
        category: "Agentic AI & Stateful Memory",
        metricPrefix: "+",
        metricValue: "100",
        metricLabel: "State Persistence",
        tags: ["LangGraph", "LangChain", "Pinecone", "Gemini", "FastAPI"],
    },
    {
        classList: "col-lg-6",
        link: "https://github.com/iAmirJ/Enterprise-book-analyzer-RAG",
        img: "/assets/imgs/pages/img-77.webp",
        title: "Enterprise Book Analyzer RAG",
        category: "Document Intelligence & Vector Search",
        metricPrefix: "-",
        metricValue: "100",
        metricLabel: "Zero Hallucinations",
        tags: ["Python", "LangChain", "FAISS", "Embeddings", "FastAPI"],
    },
];

const TECH_STACK_ITEMS = [
    "Python",
    "TypeScript",
    "JavaScript",
    "FastAPI",
    "LangChain",
    "LangGraph",
    "React.js",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "MongoDB",
    "Pinecone",
    "FAISS",
    "Docker",
    "Git / GitHub",
];

export default function Section4() {
    return (
        <div className="container-2200 bg-neutral-50 pt-30" id="projects">
            <section className="sec-4-home-4 pt-100 pb-100 rounded-5 mx-lg-3 mx-2 fix p-relative bg-neutral-0 border-100">
                <div className="container">
                    <div className="row align-items-end g-4">
                        <div className="col-xxl-7 col-lg-7">
                            <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
                                <span className="text-uppercase">
                                    <span className="text-1">FEATURED REPOSITORIES</span>
                                    <span className="text-2">FEATURED REPOSITORIES</span>
                                </span>
                                <i>
                                    {ARROW_SVG}
                                    {ARROW_SVG}
                                </i>
                            </span>
                            <h3 className="reveal-text mb-0">
                                <RevealText>Production-Ready AI Systems, RAG Pipelines &amp; Full-Stack Applications</RevealText>
                            </h3>
                        </div>
                        <div className="col-lg-3 ms-auto d-flex justify-content-lg-end">
                            <div
                                className="at-btn-group at-btn-group-transparent at_fade_anim"
                                data-delay=".5"
                                data-fade-from="bottom"
                                data-ease="bounce"
                            >
                                <a className="at-btn-circle" href="https://github.com/iAmirJ" target="_blank" rel="noreferrer">
                                    {ARROW_CIRCLE}
                                </a>
                                <a className="at-btn z-index-1" href="https://github.com/iAmirJ" target="_blank" rel="noreferrer">
                                    All Repositories ↗
                                </a>
                                <a className="at-btn-circle" href="https://github.com/iAmirJ" target="_blank" rel="noreferrer">
                                    {ARROW_CIRCLE}
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="container pt-70">
                    <div className="row g-4">
                        <div className="col-12">
                            <div className="card_case__studies-list">
                                <div className="card_case__studies-card">
                                    <div className="card_case__studies-left">
                                        <span className="card_case__studies-featured-tag">Featured Project &bull; FYP</span>
                                        <h4 className="card_case__studies-title">
                                            <a href="https://github.com/iAmirJ/VideoContentExtractor" target="_blank" rel="noreferrer">
                                                VidioMind — Dynamic AI Video Platform
                                            </a>
                                        </h4>
                                        <p className="card_case__studies-desc">
                                            A content extraction engine that ingests video sources, processes multi-modal transcripts, and feeds contextual data into LLM pipelines for automatic assessment generation, structured summaries, and Q&amp;A datasets. Built with FastAPI microservices and React dynamic components.
                                        </p>
                                        <div className="card_case__studies-metrics">
                                            <div className="card_case__studies-metric">
                                                <h4 className="card_case__studies-metric-value mb-0">
                                                    <OdometerCounter count={85} prefix="+" suffix="%" />
                                                </h4>
                                                <span className="card_case__studies-metric-label">
                                                    Transcript Pipeline Speed
                                                </span>
                                            </div>
                                            <div className="card_case__studies-metric-divider" />
                                            <div className="card_case__studies-metric">
                                                <h4 className="card_case__studies-metric-value mb-0">
                                                    <OdometerCounter count={60} prefix="-" suffix="%" />
                                                </h4>
                                                <span className="card_case__studies-metric-label">
                                                    Manual Note Effort
                                                </span>
                                            </div>
                                        </div>
                                        <div className="d-flex align-items-end justify-content-between mt-auto pt-50">
                                            <div className="card_case__studies-tags">
                                                {FEATURED_TAGS.map((tag) => (
                                                    <span key={tag} className="card_case__studies-tag">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                            <a
                                                href="https://github.com/iAmirJ/VideoContentExtractor"
                                                target="_blank"
                                                rel="noreferrer"
                                                className="card_case__studies-link text-white"
                                            >
                                                <span className="text-white text-nowrap">GitHub Repo ↗</span>
                                                {PLUS_ICON}
                                            </a>
                                        </div>
                                    </div>
                                    <div className="card_case__studies-right">
                                        <div className="card_case__studies-thumb anim-zoomin">
                                            <a href="https://github.com/iAmirJ/VideoContentExtractor" target="_blank" rel="noreferrer">
                                                <img
                                                    src="/assets/imgs/pages/img-86.webp"
                                                    alt="VidioMind AI Platform"
                                                    width={800}
                                                    height={500}
                                                    className="w-100 h-100" loading="lazy" />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {PORTFOLIO_CARDS.map((card) => (
                            <PortfolioCard3
                                key={card.title}
                                classList={card.classList}
                                link={card.link}
                                img={card.img}
                                title={card.title}
                                metricPrefix={card.metricPrefix}
                                metricValue={card.metricValue}
                                metricLabel={card.metricLabel}
                                tags={card.tags}
                            />
                        ))}

                        {/* Extra Project Card: Cohort 9 MERN */}
                        <div className="col-12 mt-4">
                            <div className="p-4 rounded-4 bg-neutral-900 text-white d-flex flex-wrap align-items-center justify-content-between gap-3">
                                <div>
                                    <span className="badge bg-primary text-white mb-2">Full-Stack &amp; API Infrastructure &bull; 10Pearls</span>
                                    <h5 className="text-white mb-1">Cohort-9 MERN &amp; Full-Stack Architecture (Notes App)</h5>
                                    <p className="text-white-50 fz-font-sm mb-0">
                                        End-to-end full-stack app featuring clean CRUD endpoints, PostgreSQL database modeling, Pino structured server logging, and SonarQube continuous code inspection.
                                    </p>
                                </div>
                                <div className="d-flex align-items-center gap-3">
                                    <a
                                        href="https://github.com/iAmirJ/cohort-9-mern-11642-aamir"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="at-btn at-btn-border-white text-white rounded-0 py-2 px-3 fz-font-sm"
                                    >
                                        <span>
                                            <span className="text-1">View Repository ↗</span>
                                            <span className="text-2">View Repository ↗</span>
                                        </span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="container pt-100">
                    <div className="row g-5 align-items-center">
                        <div className="col-lg-6 col-12">
                            <div className="award-description d-flex gap-4 pe-lg-4">
                                <div className="icon">{DIAMOND_ICON}</div>
                                <div className="content">
                                    <h5 className="revert-text mb-0 reveal-text">
                                        <RevealText>
                                            &ldquo;I believe in engineering AI with mathematical grounding and software rigor — ensuring every LLM response is deterministic, citation-backed, and wrapped in resilient backend microservices.&rdquo;
                                        </RevealText>
                                    </h5>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <span className="neutral-500 fw-600 text-uppercase letter-spacing-1 d-block mb-3">
                                Core Technologies &amp; Tooling
                            </span>
                            <div className="d-flex flex-wrap gap-2">
                                {TECH_STACK_ITEMS.map((tech) => (
                                    <span
                                        key={tech}
                                        className="px-3 py-2 bg-neutral-50 border border-100 rounded-3 fw-600 fz-font-sm text-dark"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
