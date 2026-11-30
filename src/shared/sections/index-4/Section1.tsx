// Home 4 Section 1 - Hero (Aamir Javed — AI & Full-Stack Engineer)

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const TAG_ARROW_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="9" height="10" viewBox="0 0 9 10" fill="none">
        <path
            d="M5.62494 9.99994L0.562517 10L0.5625 8.75003L4.49994 8.74996L4.5 2.39273L2.27828 4.86124L1.48278 3.97739L5.0625 0L8.64225 3.97739L7.84676 4.86124L5.625 2.3927L5.62494 9.99994Z"
            fill="currentColor"
        />
    </svg>
);

const TAGS = [
    "RAG Pipelines",
    "LangGraph & LangChain",
    "FastAPI & Python",
    "React.js & Next.js",
    "Pinecone & FAISS",
    "PostgreSQL & Docker",
];
const FOOTER_NAV = [
    { label: "RAG & Vector Search", href: "#skills" },
    { label: "LangGraph AI Agents", href: "#skills" },
    { label: "FastAPI & Node Backend", href: "#skills" },
    { label: "Full-Stack Web Dev", href: "#skills" },
];

export default function Section1() {
    return (
        <div className="bg-neutral-50" id="about">
            <div className="container-2200 sec-1-home-4-wrap p-relative z-0 pt-85">
                <div
                    className="sec-1-home-4 bg-linear-opacity p-relative bg-cover mt-20 rounded-5 mx-lg-3 mx-2"
                    data-background="/assets/imgs/pages/bg-img-4.webp"
                >
                    <div className="container p-relative z-index-1">
                        <div className="row align-items-start">
                            <div className="col-12">
                                <span className="sec-1-home-4__tagline d-inline-block mb-30 text-uppercase letter-spacing-1">
                                    [ AI / ML &bull; GenAI & LLMs &bull; Full-Stack Software Engineer ]
                                </span>
                            </div>
                            <div className="col-xxl-6 col-lg-6 mb-5 mb-lg-0 pe-xxl-5">
                                <h2 className="sec-1-home-4__headline fw-700 text-white mb-3 mb-md-4 lh-sm fz-44">
                                    Building Production RAG Pipelines, Autonomous AI Agents &amp; Scalable Web Architectures.
                                </h2>
                                <p className="text-white-50 fz-18 mb-4 mb-md-5 lh-base">
                                    Hi, I&apos;m <strong>Aamir Javed</strong>. I engineer intelligent systems combining LangChain, LangGraph, FastAPI, and modern full-stack platforms (Next.js, Node.js, PostgreSQL). Dedicated to deterministic outputs, zero hallucination, and clean, scalable code.
                                </p>
                                <div className="sec-1-home-4__btns d-flex flex-wrap gap-3">
                                    <a href="#projects" className="at-btn text-white rounded-0">
                                        <span>
                                            <span className="text-1">FEATURED REPOSITORIES</span>
                                            <span className="text-2">FEATURED REPOSITORIES</span>
                                        </span>
                                        <i>
                                            {ARROW_SVG}
                                            {ARROW_SVG}
                                        </i>
                                    </a>
                                    <a
                                        href="https://github.com/iAmirJ"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="at-btn at-btn-border-white text-white bg-transparent rounded-0"
                                    >
                                        <span>
                                            <span className="text-1">GITHUB PROFILE ↗</span>
                                            <span className="text-2">GITHUB PROFILE ↗</span>
                                        </span>
                                        <i>
                                            {ARROW_SVG}
                                            {ARROW_SVG}
                                        </i>
                                    </a>
                                    <a
                                        href="https://linkedin.com/in/iAmirJ"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="at-btn at-btn-border-white text-white bg-transparent rounded-0"
                                    >
                                        <span>
                                            <span className="text-1">LINKEDIN ↗</span>
                                            <span className="text-2">LINKEDIN ↗</span>
                                        </span>
                                        <i>
                                            {ARROW_SVG}
                                            {ARROW_SVG}
                                        </i>
                                    </a>
                                </div>
                            </div>
                            <div className="col-xxl-4 col-lg-5 col-md-10 ms-lg-auto mt-lg-0 mt-4">
                                <div className="p-4 rounded-4 bg-white-10 border border-white-15 backdrop-blur-sm text-white mb-4">
                                    <div className="d-flex align-items-center gap-3 mb-3">
                                        <div className="d-inline-flex align-items-center justify-content-center bg-white text-dark rounded-circle fw-bold" style={{ width: 44, height: 44 }}>
                                            AJ
                                        </div>
                                        <div>
                                            <h6 className="text-white mb-0 fw-700">Aamir Javed</h6>
                                            <span className="fz-font-xs text-white-50">Islamabad, PK &bull; BS Software Engineering</span>
                                        </div>
                                    </div>
                                    <p className="fz-font-sm text-white-75 mb-3">
                                        &ldquo;Engineered full-stack applications and AI automation pipelines across Digxal, 10Pearls, and Kodelix — specializing in MERN/Next.js architectures, LangGraph agents, and production RAG systems.&rdquo;
                                    </p>
                                    <div className="d-flex align-items-center justify-content-between pt-2 border-top border-white-15">
                                        <span className="fz-font-xs text-white-50">Primary Stack</span>
                                        <span className="fz-font-xs text-warning fw-600">LangGraph &bull; FastAPI &bull; Next.js</span>
                                    </div>
                                </div>
                                <div className="sec-1-home-4__tags d-flex flex-wrap gap-2 mt-30">
                                    {TAGS.map((tag, i) => (
                                        <span key={i} className="sec-1-home-4__tag cursor-pointer">
                                            {tag}
                                            {TAG_ARROW_SVG}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="sec-1-home-4__footer pt-60 pt-lg-8 mt-5 mt-lg-8">
                            <h2 className="sec-1-home-4__brand fz-200 text-white mb-4 text-scale-anim text-nowrap">
                                AAMIR JAVED
                                <span className="sec-1-home-4__brand-suffix">
                                    <sup>AI</sup>
                                </span>
                            </h2>
                            <div className="container p-relative z-index-2">
                                <div className="row">
                                    {FOOTER_NAV.map((item, i) => (
                                        <div key={i} className="col-lg-3 col-md-6 col-12 text-center">
                                            <a
                                                href={item.href}
                                                className="at-btn at-btn-border-white ps-2 pt-20 pb-20 pe-2 text-white bg-transparent rounded-0 border-bottom-0 border-start-0 border-end-0 w-100"
                                            >
                                                <span>
                                                    <span className="text-1">{item.label}</span>
                                                    <span className="text-2">{item.label}</span>
                                                </span>
                                                <i>
                                                    {ARROW_SVG}
                                                    {ARROW_SVG}
                                                </i>
                                            </a>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
