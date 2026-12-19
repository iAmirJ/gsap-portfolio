import { useState } from "react";
import { HERO_METRICS, PROFILE, TERMINAL_PLAIN_TEXT, TERMINAL_TABS } from "./portfolioData";

type TabId = (typeof TERMINAL_TABS)[number]["id"];

const VSC = {
  kw: "#c586c0", // purple keywords (import, from)
  type: "#4ec9b0", // teal types / classes
  fn: "#dcdcaa", // yellow functions / methods
  key: "#9cdcfe", // light blue keys / vars
  str: "#ce9178", // orange-salmon strings (VS Code Dark+)
  num: "#b5cea8", // light green numbers
  comment: "#6a9955", // green comments
  punct: "#d4d4d4", // punctuation / brackets
  prop: "#9cdcfe",
};

function renderHighlightedCode(tabId: TabId) {
  if (tabId === "profile") {
    return (
      <>
        <span style={{ color: VSC.punct }}>{"{\n"}</span>
        {"  "}<span style={{ color: VSC.key }}>"engineer"</span><span style={{ color: VSC.punct }}>: </span><span style={{ color: VSC.str }}>"Aamir Javed"</span><span style={{ color: VSC.punct }}>{",\n"}</span>
        {"  "}<span style={{ color: VSC.key }}>"role"</span><span style={{ color: VSC.punct }}>: </span><span style={{ color: VSC.str }}>"AI/ML &amp; Full-Stack Software Engineer"</span><span style={{ color: VSC.punct }}>{",\n"}</span>
        {"  "}<span style={{ color: VSC.key }}>"location"</span><span style={{ color: VSC.punct }}>: </span><span style={{ color: VSC.str }}>"Pakistan (Remote / Relocate)"</span><span style={{ color: VSC.punct }}>{",\n"}</span>
        {"  "}<span style={{ color: VSC.key }}>"core_focus"</span><span style={{ color: VSC.punct }}>: [</span>{"\n"}
        {"    "}<span style={{ color: VSC.str }}>"Production RAG Pipelines &amp; Vector Search"</span><span style={{ color: VSC.punct }}>{",\n"}</span>
        {"    "}<span style={{ color: VSC.str }}>"Stateful LangGraph Multi-Agent Systems"</span><span style={{ color: VSC.punct }}>{",\n"}</span>
        {"    "}<span style={{ color: VSC.str }}>"MERN, Next.js &amp; FastAPI Microservices"</span>{"\n"}
        {"  "}<span style={{ color: VSC.punct }}>],</span>{"\n"}
        {"  "}<span style={{ color: VSC.key }}>"education"</span><span style={{ color: VSC.punct }}>: </span><span style={{ color: VSC.str }}>"BS Software Engineering (2022–2026)"</span><span style={{ color: VSC.punct }}>{",\n"}</span>
        {"  "}<span style={{ color: VSC.key }}>"status"</span><span style={{ color: VSC.punct }}>: </span><span style={{ color: VSC.str }}>"open_to_opportunities"</span>{"\n"}
        <span style={{ color: VSC.punct }}>{"}"}</span>
      </>
    );
  }

  if (tabId === "agent") {
    return (
      <>
        <span style={{ color: VSC.kw }}>from </span><span style={{ color: VSC.type }}>langgraph.graph</span><span style={{ color: VSC.kw }}> import </span><span style={{ color: VSC.type }}>StateGraph</span><span style={{ color: VSC.punct }}>, </span><span style={{ color: VSC.key }}>END</span>{"\n"}
        <span style={{ color: VSC.kw }}>from </span><span style={{ color: VSC.type }}>fastapi</span><span style={{ color: VSC.kw }}> import </span><span style={{ color: VSC.type }}>FastAPI</span>{"\n\n"}
        <span style={{ color: VSC.comment }}># Grounded RAG + Stateful Agent Pipeline</span>{"\n"}
        <span style={{ color: VSC.key }}>graph</span><span style={{ color: VSC.punct }}> = </span><span style={{ color: VSC.type }}>StateGraph</span><span style={{ color: VSC.punct }}>(</span><span style={{ color: VSC.type }}>AgentState</span><span style={{ color: VSC.punct }}>)</span>{"\n"}
        <span style={{ color: VSC.key }}>graph</span><span style={{ color: VSC.punct }}>.</span><span style={{ color: VSC.fn }}>add_node</span><span style={{ color: VSC.punct }}>(</span><span style={{ color: VSC.str }}>"retrieve"</span><span style={{ color: VSC.punct }}>, </span><span style={{ color: VSC.key }}>faiss_pinecone_retriever</span><span style={{ color: VSC.punct }}>)</span>{"\n"}
        <span style={{ color: VSC.key }}>graph</span><span style={{ color: VSC.punct }}>.</span><span style={{ color: VSC.fn }}>add_node</span><span style={{ color: VSC.punct }}>(</span><span style={{ color: VSC.str }}>"rerank"</span><span style={{ color: VSC.punct }}>, </span><span style={{ color: VSC.key }}>semantic_reranker</span><span style={{ color: VSC.punct }}>)</span>{"\n"}
        <span style={{ color: VSC.key }}>graph</span><span style={{ color: VSC.punct }}>.</span><span style={{ color: VSC.fn }}>add_node</span><span style={{ color: VSC.punct }}>(</span><span style={{ color: VSC.str }}>"generate"</span><span style={{ color: VSC.punct }}>, </span><span style={{ color: VSC.key }}>strict_citation_llm</span><span style={{ color: VSC.punct }}>)</span>{"\n\n"}
        <span style={{ color: VSC.key }}>graph</span><span style={{ color: VSC.punct }}>.</span><span style={{ color: VSC.fn }}>set_entry_point</span><span style={{ color: VSC.punct }}>(</span><span style={{ color: VSC.str }}>"retrieve"</span><span style={{ color: VSC.punct }}>)</span>{"\n"}
        <span style={{ color: VSC.key }}>graph</span><span style={{ color: VSC.punct }}>.</span><span style={{ color: VSC.fn }}>add_edge</span><span style={{ color: VSC.punct }}>(</span><span style={{ color: VSC.str }}>"retrieve"</span><span style={{ color: VSC.punct }}>, </span><span style={{ color: VSC.str }}>"rerank"</span><span style={{ color: VSC.punct }}>)</span>{"\n"}
        <span style={{ color: VSC.key }}>graph</span><span style={{ color: VSC.punct }}>.</span><span style={{ color: VSC.fn }}>add_edge</span><span style={{ color: VSC.punct }}>(</span><span style={{ color: VSC.str }}>"rerank"</span><span style={{ color: VSC.punct }}>, </span><span style={{ color: VSC.str }}>"generate"</span><span style={{ color: VSC.punct }}>)</span>{"\n"}
        <span style={{ color: VSC.key }}>graph</span><span style={{ color: VSC.punct }}>.</span><span style={{ color: VSC.fn }}>add_edge</span><span style={{ color: VSC.punct }}>(</span><span style={{ color: VSC.str }}>"generate"</span><span style={{ color: VSC.punct }}>, </span><span style={{ color: VSC.key }}>END</span><span style={{ color: VSC.punct }}>)</span>{"\n\n"}
        <span style={{ color: VSC.key }}>agent_app</span><span style={{ color: VSC.punct }}> = </span><span style={{ color: VSC.key }}>graph</span><span style={{ color: VSC.punct }}>.</span><span style={{ color: VSC.fn }}>compile</span><span style={{ color: VSC.punct }}>()</span>
      </>
    );
  }

  return (
    <>
      <span style={{ color: VSC.kw }}>import </span><span style={{ color: VSC.key }}>express</span><span style={{ color: VSC.kw }}> from </span><span style={{ color: VSC.str }}>"express"</span><span style={{ color: VSC.punct }}>;</span>{"\n"}
      <span style={{ color: VSC.kw }}>import </span><span style={{ color: VSC.key }}>pino</span><span style={{ color: VSC.kw }}> from </span><span style={{ color: VSC.str }}>"pino"</span><span style={{ color: VSC.punct }}>;</span>{"\n\n"}
      <span style={{ color: VSC.kw }}>const </span><span style={{ color: VSC.key }}>app</span><span style={{ color: VSC.punct }}> = </span><span style={{ color: VSC.fn }}>express</span><span style={{ color: VSC.punct }}>();</span>{"\n"}
      <span style={{ color: VSC.kw }}>const </span><span style={{ color: VSC.key }}>logger</span><span style={{ color: VSC.punct }}> = </span><span style={{ color: VSC.fn }}>pino</span><span style={{ color: VSC.punct }}>({"{"} </span><span style={{ color: VSC.prop }}>level</span><span style={{ color: VSC.punct }}>: </span><span style={{ color: VSC.str }}>"info"</span><span style={{ color: VSC.punct }}> {"}"});</span>{"\n\n"}
      <span style={{ color: VSC.comment }}>// 10Pearls Cohort-9 Production API Pattern</span>{"\n"}
      <span style={{ color: VSC.key }}>app</span><span style={{ color: VSC.punct }}>.</span><span style={{ color: VSC.fn }}>use</span><span style={{ color: VSC.punct }}>(</span><span style={{ color: VSC.str }}>"/api/v1/notes"</span><span style={{ color: VSC.punct }}>, </span><span style={{ color: VSC.key }}>jwtAuthMiddleware</span><span style={{ color: VSC.punct }}>, </span><span style={{ color: VSC.key }}>notesRouter</span><span style={{ color: VSC.punct }}>);</span>{"\n"}
      <span style={{ color: VSC.key }}>app</span><span style={{ color: VSC.punct }}>.</span><span style={{ color: VSC.fn }}>get</span><span style={{ color: VSC.punct }}>(</span><span style={{ color: VSC.str }}>"/health"</span><span style={{ color: VSC.punct }}>, (</span><span style={{ color: VSC.key }}>_req</span><span style={{ color: VSC.punct }}>, </span><span style={{ color: VSC.key }}>res</span><span style={{ color: VSC.punct }}>) =&gt; {"{"}</span>{"\n"}
      {"  "}<span style={{ color: VSC.key }}>res</span><span style={{ color: VSC.punct }}>.</span><span style={{ color: VSC.fn }}>status</span><span style={{ color: VSC.punct }}>(</span><span style={{ color: VSC.num }}>200</span><span style={{ color: VSC.punct }}>).</span><span style={{ color: VSC.fn }}>json</span><span style={{ color: VSC.punct }}>({"{"} </span><span style={{ color: VSC.prop }}>ok</span><span style={{ color: VSC.punct }}>: </span><span style={{ color: "#569cd6" }}>true</span><span style={{ color: VSC.punct }}>, </span><span style={{ color: VSC.prop }}>db</span><span style={{ color: VSC.punct }}>: </span><span style={{ color: VSC.str }}>"postgresql"</span><span style={{ color: VSC.punct }}> {"}"});</span>{"\n"}
      <span style={{ color: VSC.punct }}>{"}"});</span>
    </>
  );
}

const featuredTools = ["Python", "FastAPI", "React", "PostgreSQL", "LangGraph", "TypeScript"];

export default function HeroSection() {
  const [paused, setPaused] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>(TERMINAL_TABS[0].id);
  const [copied, setCopied] = useState(false);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(TERMINAL_PLAIN_TEXT[activeTab]);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <section id="about" className="swe-section swe-hero">
      <div className="swe-container">
        <div className="swe-hero-grid">
          <div className="swe-reveal">
            <div className="swe-status-pill">
              <span className="swe-status-dot" aria-hidden="true" />
              <span>{PROFILE.location} &bull; {PROFILE.availability}</span>
            </div>

            <h1 className="swe-hero-title">
              <span className="swe-title-mask"><span>AI/ML &amp; Full-Stack</span></span>{" "}
              <span className="swe-title-mask"><span className="swe-hero-gradient">Software Engineer</span></span>
            </h1>

            <p className="swe-hero-subtitle">{PROFILE.bio}</p>

            <div className="swe-stack-strip" data-paused={paused}>
              <div className="swe-stack-window">
                <div className="swe-stack-track">
                  {[0, 1].map(copy => <div key={copy} className="swe-stack-group" aria-hidden={copy === 1}>
                    {featuredTools.map(tool => <span key={tool}>{tool}</span>)}
                  </div>)}
                </div>
              </div>
              <button type="button" aria-label={paused ? "Play skills animation" : "Pause skills animation"}
                onClick={() => setPaused(!paused)}>{paused ? "▶" : "Ⅱ"}</button>
            </div>
            <div className="swe-hero-actions d-flex flex-wrap align-items-center gap-3">
              <a href="#projects" className="swe-btn-primary">
                Explore Projects
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noreferrer"
                className="swe-btn-secondary"
              >
                Resume ↗
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="swe-btn-secondary"
              >
                LinkedIn ↗
              </a>
            </div>

            <div className="swe-hero-metrics">
              {HERO_METRICS.map((metric) => (
                <div key={metric.label}>
                  <div className="swe-metric-value">{metric.value}</div>
                  <svg className="swe-metric-arc" viewBox="0 0 40 12" aria-hidden="true">
                    <path d="M1 11 Q20 -7 39 11" pathLength="1" />
                  </svg>
                  <div className="swe-metric-label">{metric.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="swe-reveal">
            <div className="swe-terminal" role="region" aria-label="Developer Architecture Code Preview">
              <div className="swe-terminal-bar">
                <div className="swe-terminal-dots" aria-hidden="true">
                  <span className="swe-terminal-dot" style={{ background: "#ef4444" }} />
                  <span className="swe-terminal-dot" style={{ background: "#f59e0b" }} />
                  <span className="swe-terminal-dot" style={{ background: "#10b981" }} />
                </div>

                <div className="swe-terminal-tabs" role="tablist" aria-label="Code files">
                  {TERMINAL_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === tab.id}
                      className="swe-terminal-tab"
                      onClick={() => setActiveTab(tab.id)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="swe-terminal-tab"
                  aria-label="Copy snippet"
                >
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>

              <pre className="swe-terminal-body">
                <code>{renderHighlightedCode(activeTab)}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
