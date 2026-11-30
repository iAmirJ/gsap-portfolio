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
  resume: "https://drive.google.com/file/d/1zkFZL6Z4upEdei0Zv4AewoHZ_pCjP2Qu/view?usp=sharing",
  bio: "I engineer production RAG pipelines, stateful multi-agent workflows, and scalable full-stack web applications using FastAPI, Node.js, React, Next.js, and PostgreSQL — focused on deterministic outputs, clean architecture, and reliable APIs.",
};

export const HERO_METRICS = [
  { value: "3+", label: "Engineering Roles (AI & MERN)" },
  { value: "9+", label: "Production & GitHub Projects" },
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
      "Pakistan-focused event & wedding planning platform built with Next.js, featuring automated CRM lead tracking, vendor workflows, and AI-assisted customer response pipelines.",
    architectureOverview:
      "Built modular Next.js frontend views backed by RESTful APIs and database integrations deployed on Vercel. Integrated automated CRM workflows that track customer inquiries, manage vendor profiles, and route AI-generated responses directly to live communication channels.",
    highlights: [
      "Scalable Next.js frontend architecture & dashboard reliability improvements",
      "Automated CRM lead routing, vendor profiles, and AI-assisted customer replies",
      "Production deployment on Vercel with continuous UX refinements",
    ],
    tags: ["Next.js", "JavaScript", "REST APIs", "CRM", "Vercel"],
    liveUrl: "https://jashn.pk/",
  },
  {
    id: "videomind",
    title: "VidioMind — Dynamic AI Video Platform",
    badge: "FYP • AI & Full-Stack",
    category: "ai",
    summary:
      "Content extraction engine that ingests video sources, processes multi-modal transcripts, and feeds contextual data into LLM pipelines for structured summaries, presentations, blog posts, and Q&A datasets.",
    architectureOverview:
      "Full-stack architecture pairing dynamic React UI components with FastAPI microservices and RAG vector retrieval. Video transcripts are parsed, chunked, and routed into LLM pipelines to generate structured educational materials and short-clip workflows, secured via JWT authentication and validation middleware.",
    highlights: [
      "FastAPI microservices orchestrating transcript processing & long-to-short conversion",
      "LLM content pipeline generating structured blog posts, slides & Q&A datasets",
      "JWT authentication, custom REST endpoints, and validation middleware",
    ],
    tags: ["React.js", "Python", "FastAPI", "RAG", "Vector DB", "JWT"],
    githubUrl: "https://github.com/iAmirJ/VideoContentExtractor",
  },
  {
    id: "mgc-sales",
    title: "MGC Sales Assistant & Lead Scoring",
    badge: "GenAI + ML Scoring",
    category: "ai",
    summary:
      "RAG knowledge retrieval assistant for real estate unit pricing paired with a SQL CRM schema (duplicate lead detection) and a Gradient Boosting lead-scoring model.",
    architectureOverview:
      "Combines a grounded RAG assistant querying corporate pricing documents with a PostgreSQL CRM schema featuring duplicate lead detection. A custom Gradient Boosting classifier scores incoming leads using Precision-Recall AUC optimization while strictly preventing target leakage.",
    highlights: [
      "Enforces deterministic JSON schemas & custom system prompts for token efficiency",
      "Gradient Boosting optimized for Precision-Recall AUC without target leakage",
      "PostgreSQL CRM integration with automated duplicate lead detection",
    ],
    tags: ["Python", "Scikit-Learn", "PostgreSQL", "RAG", "Streamlit"],
    githubUrl: "https://github.com/iAmirJ/mgc-sales-assistant",
  },
  {
    id: "eco-csr",
    title: "Eco-CSR Agent (Autonomous Consultant)",
    badge: "Agentic AI",
    category: "ai",
    summary:
      "Autonomous AI consultant built to evaluate corporate environmental initiatives, surface compliance insights, and guide multi-step decision making with persistent state.",
    architectureOverview:
      "Engineered around LangGraph state machines with conditional branching and multi-turn conversation persistence. Connects to a Pinecone vector index using Gemini embeddings for live document-augmented compliance scoring via FastAPI.",
    highlights: [
      "LangGraph state machines with conditional branching & multi-turn persistence",
      "Pinecone vector index integration for live document-augmented scoring",
      "FastAPI service layer exposing stateful agent endpoints",
    ],
    tags: ["LangGraph", "LangChain", "Pinecone", "Gemini", "FastAPI"],
    githubUrl: "https://github.com/iAmirJ/eco-csr-agent",
  },
  {
    id: "book-rag",
    title: "Enterprise Book Analyzer RAG",
    badge: "Document Intelligence",
    category: "ai",
    summary:
      "Enterprise document intelligence system engineered for grounded Q&A and semantic search across multi-chapter volumes with strict citation constraints and zero hallucinations.",
    architectureOverview:
      "Processes large multi-chapter documents using recursive text splitting with overlap to preserve cross-section context, indexed in a FAISS vector store. Grounded prompt templates enforce strict citation constraints and prevent unverified model extrapolation.",
    highlights: [
      "Recursive text chunking with overlap to preserve cross-section semantic context",
      "FAISS similarity search minimizing latency for multi-query deep dives",
      "Grounded prompt templates with strict citation constraints",
    ],
    tags: ["Python", "LangChain", "FAISS", "FastAPI", "Streamlit"],
    githubUrl: "https://github.com/iAmirJ/Enterprise-book-analyzer-RAG",
  },
  {
    id: "cohort9-mern",
    title: "Cohort-9 MERN & Full-Stack Notes App",
    badge: "10Pearls • Full-Stack",
    category: "fullstack",
    summary:
      "Production-grade full-stack web application built during the 10Pearls Shine Cohort 9 engineering program, emphasizing clean architecture, observability, and static analysis.",
    architectureOverview:
      "Designed from scratch with React.js frontend, Node.js/Express REST APIs, and PostgreSQL relational modeling. Deployed on AWS with CI/CD pipelines, structured Pino server logging, automated tests, and SonarQube continuous code quality checks.",
    highlights: [
      "Clean CRUD REST APIs, relational PostgreSQL modeling & React state management",
      "Pino structured server logging, automated tests, and SonarQube quality gates",
      "AWS deployment with CI/CD pipeline discipline",
    ],
    tags: ["React.js", "Node.js", "Express.js", "PostgreSQL", "SonarQube", "Pino"],
    githubUrl: "https://github.com/iAmirJ/cohort-9-mern-11642-aamir",
  },
  {
    id: "django-aws-app",
    title: "Django Cloud Web App (AWS Deployment)",
    badge: "Cloud & Backend",
    category: "fullstack",
    summary:
      "Python & Django web application built and deployed on AWS infrastructure to master cloud hosting, environment configuration, and production server management.",
    architectureOverview:
      "Modular Django MVC application configured for cloud deployment on AWS EC2/cloud services, covering static asset handling, environment security, and production WSGI serving.",
    highlights: [
      "Full AWS cloud deployment workflow & server configuration",
      "Clean Django backend architecture with structured routing and views",
    ],
    tags: ["Python", "Django", "AWS", "Cloud Deployment"],
    githubUrl: "https://github.com/iAmirJ/django-app",
    isExtra: true,
  },
  {
    id: "personal-portfolio-ts",
    title: "TypeScript Developer Portfolio",
    badge: "Frontend Architecture",
    category: "fullstack",
    summary:
      "Modern TypeScript-based developer portfolio showcasing responsive UI components, clean state architecture, and fast client-side performance.",
    architectureOverview:
      "Component-driven TypeScript frontend architecture emphasizing type safety, reusable UI primitives, and responsive layout patterns.",
    highlights: [
      "Strict TypeScript component architecture with modular styling",
      "Responsive layout engineered for fast loading and clean typography",
    ],
    tags: ["TypeScript", "React", "UI Architecture"],
    githubUrl: "https://github.com/iAmirJ/personal-portfolio",
    isExtra: true,
  },
  {
    id: "os-cpp-project",
    title: "Operating System Kernel & Scheduling Sim",
    badge: "Systems & C++",
    category: "fullstack",
    summary:
      "Low-level C++ systems project implementing core Operating System concepts including process scheduling, synchronization, and memory management.",
    architectureOverview:
      "Written in C++ to model OS-level resource allocation, process queues, and deterministic scheduling algorithms with low-overhead data structures.",
    highlights: [
      "Core OS process scheduling and memory management algorithms in C++",
      "Strong computer science fundamentals and low-level problem solving",
    ],
    tags: ["C++", "Operating Systems", "Data Structures", "Algorithms"],
    githubUrl: "https://github.com/iAmirJ/Operating-System-Project",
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
