export type ProjectCategory = "ai" | "fullstack";

export interface ProjectItem {
  id: string;
  title: string;
  badge: string;
  category: ProjectCategory;
  summary: string;
  architectureOverview: string;
  highlights: string[];
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  fiverrUrl?: string;
  upworkUrl?: string;
  isExtra?: boolean;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  points: string[];
  tags: string[];
}

export interface SkillGroup {
  title: string;
  codeLabel: string;
  description: string;
  items: string[];
}

export const PROFILE = {
  name: "Aamir Javed",
  handle: "aamir.dev",
  role: "AI/ML & Full-Stack Software Engineer",
  location: "Pakistan",
  availability: "Open to Full-Time / Remote / Relocate",
  email: "amirjaved1925@gmail.com",
  phone: "+92 305 1925331",
  phoneHref: "tel:+923051925331",
  github: "https://github.com/iAmirJ",
  linkedin: "https://linkedin.com/in/iAmirJ",
  fiverr: "https://www.fiverr.com/amir_javed_1",
  upwork: "https://www.upwork.com/freelancers/~019fbf6f751f725e70",
  resume: "https://drive.google.com/file/d/1zkFZL6Z4upEdei0Zv4AewoHZ_pCjP2Qu/view?usp=sharing",
  bio: "I’m Aamir Javed, a software engineer based in Pakistan. I build retrieval-augmented generation (RAG) systems, multi-agent workflows, and web applications with FastAPI, Node.js, React, Next.js, and PostgreSQL.",
};

export const HERO_METRICS = [
  { value: "3+", label: "Engineering Roles (AI & MERN)" },
  { value: "10+", label: "Production & GitHub Projects" },
  { value: "4", label: "Verified Industry Credentials" },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "AI / ML & Agentic Systems",
    codeLabel: "01 // AI_ML_AGENTS",
    description: "Stateful multi-step agent orchestration, grounded generation, and core deep learning.",
    items: [
      "LangGraph",
      "LangChain",
      "RAG Pipelines",
      "Multi-Agent Workflows",
      "Prompt Engineering",
      "Hallucination Reduction",
      "Scikit-Learn",
      "Transformers (From Scratch)",
    ],
  },
  {
    title: "Full-Stack & Backend APIs",
    codeLabel: "02 // FULLSTACK_BACKEND",
    description: "Scalable REST microservices, authentication middleware, and relational/NoSQL schemas.",
    items: [
      "Python",
      "FastAPI",
      "Flask",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "MongoDB",
      "REST APIs",
      "JWT Auth",
      "Pino Logging",
    ],
  },
  {
    title: "LLMs, Embeddings & Vector Search",
    codeLabel: "03 // LLM_VECTOR_RAG",
    description: "Low-latency semantic search, recursive chunking, and strict citation retrieval.",
    items: [
      "OpenAI / Gemini APIs",
      "FAISS",
      "Pinecone",
      "ChromaDB",
      "Semantic Search",
      "Text Embeddings",
      "Re-ranking",
      "Structured JSON Output",
    ],
  },
  {
    title: "Frontend, DevOps & Code Quality",
    codeLabel: "04 // FRONTEND_DEVOPS",
    description: "Modern responsive UIs, automated testing, CI/CD pipelines, and static analysis.",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "Docker",
      "AWS",
      "Git / GitHub",
      "CI/CD",
      "SonarQube",
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Full Stack AI Engineer",
    company: "Digxal",
    period: "Aug 2026 – Present",
    location: "Islamabad, PK",
    type: "Full-Time",
    points: [
      "Engineered full-stack web platforms utilizing Next.js frontends and Node.js backend services with scalable REST APIs.",
      "Integrated AI and LLM-powered automation into the Jashn.pk CRM system to automatically reply to customer inquiries and streamline lead workflows.",
      "Designed and maintained dashboard modules and backend endpoints connecting automated AI agent responses with live customer channels.",
    ],
    tags: ["Next.js", "Node.js", "Python", "FastAPI", "LLM Automation", "CRM"],
  },
  {
    role: "MERN Stack Intern",
    company: "10Pearls (Shine Cohort 9)",
    period: "May 2026 – Jul 2026",
    location: "Islamabad, PK",
    type: "Internship",
    points: [
      "Designed, developed, and maintained an end-to-end full-stack Notes web application from scratch using React.js and Node.js.",
      "Collaborated with senior engineers to build scalable PostgreSQL database schemas and clean, documented RESTful APIs.",
      "Integrated automated testing, structured server-side logging with Pino, and SonarQube continuous code quality inspection.",
    ],
    tags: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Pino", "SonarQube"],
  },
  {
    role: "Full Stack AI Intern",
    company: "Kodelix",
    period: "Jan 2026 – Apr 2026",
    location: "Remote",
    type: "Internship",
    points: [
      "Built and orchestrated multi-step LLM agent workflows with LangChain and LangGraph using conditional routing and stateful memory.",
      "Developed automated RAG pipelines for agencies while strictly maintaining internal document privacy.",
      "Designed and implemented backend REST APIs in Python and FastAPI to expose AI agent capabilities to downstream apps.",
    ],
    tags: ["Python", "FastAPI", "LangChain", "LangGraph", "RAG", "Vector DB"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "jashn-pk",
    title: "Jashn.pk — Event Planning & CRM Platform",
    badge: "Production Web App",
    category: "fullstack",
    summary:
      "Jashn.pk helps people plan weddings and events in Pakistan. Its Next.js platform connects vendor profiles with a CRM that routes inquiries and tracks leads.",
    architectureOverview:
      "Built modular Next.js frontend views backed by RESTful APIs and database integrations deployed on Vercel. Integrated automated CRM workflows that track customer inquiries, manage vendor profiles, and route AI-generated responses directly to live communication channels.",
    highlights: [
      "Scalable Next.js frontend architecture & dashboard reliability improvements",
      "Automated CRM lead routing, vendor profiles, and AI-assisted customer replies",
      "Production deployment on Vercel with continuous UX refinements",
    ],
    tags: ["Next.js", "JavaScript", "REST APIs", "CRM", "Vercel"],
    liveUrl: "https://jashn.pk/",
    fiverrUrl: "https://www.fiverr.com/amir_javed_1",
    upworkUrl: "https://www.upwork.com/freelancers/~019fbf6f751f725e70",
  },
  {
    id: "videomind",
    title: "VidioMind — Dynamic AI Video Platform",
    badge: "FYP • AI & Full-Stack",
    category: "ai",
    summary:
      "VidioMind turns video transcripts into study materials. Students and researchers can read summaries, generate slides, and ask questions about a video.",
    architectureOverview:
      "Full-stack architecture pairing dynamic React UI components with FastAPI microservices and RAG vector retrieval. Video transcripts are parsed, chunked, and routed into LLM pipelines to generate structured educational materials and short-clip workflows, secured via JWT authentication and validation middleware.",
    highlights: [
      "FastAPI microservices orchestrating transcript processing & long-to-short conversion",
      "LLM content pipeline generating structured blog posts, slides & Q&A datasets",
      "JWT authentication, custom REST endpoints, and validation middleware",
    ],
    tags: ["React.js", "Python", "FastAPI", "RAG", "Vector DB", "JWT"],
    githubUrl: "https://github.com/iAmirJ/VideoContentExtractor",
    fiverrUrl: "https://www.fiverr.com/amir_javed_1",
    upworkUrl: "https://www.upwork.com/freelancers/~019fbf6f751f725e70?p=2049961208122081280",
  },
  {
    id: "mgc-sales",
    title: "MGC Sales Assistant & Lead Scoring",
    badge: "GenAI + ML Scoring",
    category: "ai",
    summary:
      "MGC Sales Assistant answers real estate pricing questions from company documents, detects duplicate CRM leads, and scores new leads with a machine learning model.",
    architectureOverview:
      "Combines a grounded RAG assistant querying corporate pricing documents with a PostgreSQL CRM schema featuring duplicate lead detection. A custom Gradient Boosting classifier scores incoming leads using Precision-Recall AUC optimization while strictly preventing target leakage.",
    highlights: [
      "Enforces deterministic JSON schemas & custom system prompts for token efficiency",
      "Gradient Boosting optimized for Precision-Recall AUC without target leakage",
      "PostgreSQL CRM integration with automated duplicate lead detection",
    ],
    tags: ["Python", "Scikit-Learn", "PostgreSQL", "RAG", "Streamlit"],
    githubUrl: "https://github.com/iAmirJ/mgc-sales-assistant",
    fiverrUrl: "https://www.fiverr.com/amir_javed_1",
    upworkUrl: "https://www.upwork.com/freelancers/~019fbf6f751f725e70",
  },
  {
    id: "hia-agent",
    title: "Health Insights Agent (HIA) — Medical Report Analyzer",
    badge: "Agentic AI & RAG",
    category: "ai",
    summary:
      "Health Insights Agent (HIA) analyzes medical blood reports using an Analysis Agent for detailed reporting and a RAG Chat Agent powered by FAISS and HuggingFace for follow-up Q&A.",
    architectureOverview:
      "Built with an agentic architecture pairing an Analysis Agent for structured blood-report evaluation with a RAG Chat Agent (FAISS + HuggingFace). Implemented a multi-model LLM cascade via Groq (Llama 3.x series) with fallback support, Supabase authentication, persistent chat sessions, and PDF extraction inside a responsive Streamlit UI.",
    highlights: [
      "Dual-agent architecture: Analysis Agent for reporting + RAG Chat Agent (FAISS, HuggingFace)",
      "Multi-model LLM cascade via Groq (Llama 3.x series) ensuring fast, fallback-supported responses",
      "Supabase authentication, persistent chat sessions, and PDF blood-report extraction in Streamlit",
    ],
    tags: ["Python", "LangChain", "FAISS", "Groq", "Supabase", "Streamlit", "RAG"],
    fiverrUrl: "https://www.fiverr.com/amir_javed_1",
    upworkUrl: "https://www.upwork.com/freelancers/~019fbf6f751f725e70?p=2050284513131237376",
  },
  {
    id: "eco-csr",
    title: "Eco-CSR Agent (Autonomous Consultant)",
    badge: "Agentic AI",
    category: "ai",
    summary:
      "Eco-CSR Agent helps teams review environmental initiatives. It retrieves supporting documents from Pinecone and uses LangGraph to track follow-up questions.",
    architectureOverview:
      "Engineered around LangGraph state machines with conditional branching and multi-turn conversation persistence. Connects to a Pinecone vector index using Gemini embeddings for live document-augmented compliance scoring via FastAPI.",
    highlights: [
      "LangGraph state machines with conditional branching & multi-turn persistence",
      "Pinecone vector index integration for live document-augmented scoring",
      "FastAPI service layer exposing stateful agent endpoints",
    ],
    tags: ["LangGraph", "LangChain", "Pinecone", "Gemini", "FastAPI"],
    githubUrl: "https://github.com/iAmirJ/eco-csr-agent",
    fiverrUrl: "https://www.fiverr.com/amir_javed_1",
    upworkUrl: "https://www.upwork.com/freelancers/~019fbf6f751f725e70",
  },
  {
    id: "book-rag",
    title: "Enterprise Book Analyzer RAG",
    badge: "Document Intelligence",
    category: "ai",
    summary:
      "Enterprise Book Analyzer answers questions across book chapters and cites the source passages so readers can check each answer against the text.",
    architectureOverview:
      "Processes large multi-chapter documents using recursive text splitting with overlap to preserve cross-section context, indexed in a FAISS vector store. Grounded prompt templates enforce strict citation constraints and prevent unverified model extrapolation.",
    highlights: [
      "Recursive text chunking with overlap to preserve cross-section semantic context",
      "FAISS similarity search minimizing latency for multi-query deep dives",
      "Grounded prompt templates with strict citation constraints",
    ],
    tags: ["Python", "LangChain", "FAISS", "FastAPI", "Streamlit"],
    githubUrl: "https://github.com/iAmirJ/Enterprise-book-analyzer-RAG",
    fiverrUrl: "https://www.fiverr.com/amir_javed_1",
    upworkUrl: "https://www.upwork.com/freelancers/~019fbf6f751f725e70",
  },
  {
    id: "cohort9-mern",
    title: "Cohort-9 MERN & Full-Stack Notes App",
    badge: "10Pearls • Full-Stack",
    category: "fullstack",
    summary:
      "This notes app uses React, Express, and PostgreSQL to create, edit, and retrieve notes. Aamir built it during the 10Pearls Shine Cohort 9 engineering program.",
    architectureOverview:
      "Designed from scratch with React.js frontend, Node.js/Express REST APIs, and PostgreSQL relational modeling. Deployed on AWS with CI/CD pipelines, structured Pino server logging, automated tests, and SonarQube continuous code quality checks.",
    highlights: [
      "Clean CRUD REST APIs, relational PostgreSQL modeling & React state management",
      "Pino structured server logging, automated tests, and SonarQube quality gates",
      "AWS deployment with CI/CD pipeline discipline",
    ],
    tags: ["React.js", "Node.js", "Express.js", "PostgreSQL", "SonarQube", "Pino"],
    githubUrl: "https://github.com/iAmirJ/cohort-9-mern-11642-aamir",
    fiverrUrl: "https://www.fiverr.com/amir_javed_1",
    upworkUrl: "https://www.upwork.com/freelancers/~019fbf6f751f725e70",
    isExtra: true,
  },
  {
    id: "django-aws-app",
    title: "Django Cloud Web App (AWS Deployment)",
    badge: "Cloud & Backend",
    category: "fullstack",
    summary:
      "This Django project shows how to deploy a Python web application on AWS, configure its production server, and serve static files.",
    architectureOverview:
      "Modular Django MVC application configured for cloud deployment on AWS EC2/cloud services, covering static asset handling, environment security, and production WSGI serving.",
    highlights: [
      "Full AWS cloud deployment workflow & server configuration",
      "Clean Django backend architecture with structured routing and views",
    ],
    tags: ["Python", "Django", "AWS", "Cloud Deployment"],
    githubUrl: "https://github.com/iAmirJ/django-app",
    fiverrUrl: "https://www.fiverr.com/amir_javed_1",
    upworkUrl: "https://www.upwork.com/freelancers/~019fbf6f751f725e70",
    isExtra: true,
  },
  {
    id: "personal-portfolio-ts",
    title: "TypeScript Developer Portfolio",
    badge: "Frontend Architecture",
    category: "fullstack",
    summary:
      "This developer portfolio uses reusable React components and TypeScript to present projects on desktop and mobile screens.",
    architectureOverview:
      "Component-driven TypeScript frontend architecture emphasizing type safety, reusable UI primitives, and responsive layout patterns.",
    highlights: [
      "Strict TypeScript component architecture with modular styling",
      "Responsive layout engineered for fast loading and clean typography",
    ],
    tags: ["TypeScript", "React", "UI Architecture"],
    githubUrl: "https://github.com/iAmirJ/personal-portfolio",
    fiverrUrl: "https://www.fiverr.com/amir_javed_1",
    upworkUrl: "https://www.upwork.com/freelancers/~019fbf6f751f725e70",
    isExtra: true,
  },
  {
    id: "os-cpp-project",
    title: "Operating System Kernel & Scheduling Sim",
    badge: "Systems & C++",
    category: "fullstack",
    summary:
      "This C++ simulator models how an operating system schedules processes, manages memory, and coordinates access to shared resources.",
    architectureOverview:
      "Written in C++ to model OS-level resource allocation, process queues, and deterministic scheduling algorithms with low-overhead data structures.",
    highlights: [
      "Core OS process scheduling and memory management algorithms in C++",
      "Strong computer science fundamentals and low-level problem solving",
    ],
    tags: ["C++", "Operating Systems", "Data Structures", "Algorithms"],
    githubUrl: "https://github.com/iAmirJ/Operating-System-Project",
    fiverrUrl: "https://www.fiverr.com/amir_javed_1",
    upworkUrl: "https://www.upwork.com/freelancers/~019fbf6f751f725e70",
    isExtra: true,
  },
];

export const CERTIFICATIONS = [
  {
    title: "Machine Learning Specialization",
    issuer: "Coursera — DeepLearning.AI",
    type: "Specialization",
    url: "https://www.coursera.org/specializations/machine-learning-introduction",
  },
  {
    title: "Mathematics for Machine Learning",
    issuer: "Coursera",
    type: "Specialization",
    url: "https://www.coursera.org/specializations/mathematics-machine-learning",
  },
  {
    title: "Problem Solving (Expert) Verified",
    issuer: "HackerRank",
    type: "Verified Skill",
    url: "https://www.hackerrank.com",
  },
  {
    title: "Cohort-9 Full Stack Engineering",
    issuer: "10Pearls Shine Fellowship",
    type: "Engineering Cohort",
    url: "https://10pearls.com",
  },
];

export const TERMINAL_TABS = [
  {
    id: "profile",
    label: "profile.json",
  },
  {
    id: "agent",
    label: "rag_agent.py",
  },
  {
    id: "mern",
    label: "server.ts",
  },
] as const;

export const TERMINAL_PLAIN_TEXT: Record<(typeof TERMINAL_TABS)[number]["id"], string> = {
  profile: `{
  "engineer": "Aamir Javed",
  "role": "AI/ML & Full-Stack Software Engineer",
  "location": "Pakistan (Remote / Relocate)",
  "core_focus": [
    "Production RAG Pipelines & Vector Search",
    "Stateful LangGraph Multi-Agent Systems",
    "MERN, Next.js & FastAPI Microservices"
  ],
  "education": "BS Software Engineering (2022–2026)",
  "status": "open_to_opportunities"
}`,
  agent: `from langgraph.graph import StateGraph, END
from fastapi import FastAPI

# Grounded RAG + Stateful Agent Pipeline
graph = StateGraph(AgentState)
graph.add_node("retrieve", faiss_pinecone_retriever)
graph.add_node("rerank", semantic_reranker)
graph.add_node("generate", strict_citation_llm)

graph.set_entry_point("retrieve")
graph.add_edge("retrieve", "rerank")
graph.add_edge("rerank", "generate")
graph.add_edge("generate", END)

agent_app = graph.compile()`,
  mern: `import express from "express";
import pino from "pino";

const app = express();
const logger = pino({ level: "info" });

// 10Pearls Cohort-9 Production API Pattern
app.use("/api/v1/notes", jwtAuthMiddleware, notesRouter);
app.get("/health", (_req, res) => {
  res.status(200).json({ ok: true, db: "postgresql" });
});`,
};
