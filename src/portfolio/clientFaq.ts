import { CERTIFICATIONS, EXPERIENCES, PROFILE, PROJECTS } from "./portfolioData.js";

export const scopeRedirect = "I’m Aamir’s personal assistant. I can answer technology questions, explain his projects, or help you explore how he could contribute to yours. What are you working on?";

export function explicitRequest(question: string) {
  return /\b(?:nudes?|nudity|porn(?:ography|ographic)?|nsfw|erotica|xxx|nang[ai] tasveer)\b|नग्न|अश्लील/i.test(question.normalize("NFKC"));
}

export function greetingReply(value: string) {
  const text = value.toLowerCase().replace(/[?!.,’']/g, "").replace(/\s+/g, " ").trim();
  if (/^(?:(?:hi|hey|hello|hiya)(?: there| aamir| bot)?\s*)?(?:how are you(?: doing)?|hows it going|how are things)(?: today)?$/.test(text))
    return "I’m doing well, thanks for asking! How are you? If you have a project in mind, I’d love to hear about it.";
  if (/^(hi|hey|hello|hiya)( there| aamir| bot)?$|^good (morning|afternoon|evening)$/.test(text))
    return "Hi there! Nice to meet you. What brings you here today?";
  if (/^(salaam|salam|assalamu? alaikum|assalam o alaikum|السلام علیکم)$/.test(text))
    return "Wa alaikum assalam! Kaise hain aap? Aaj main aapki kya madad kar sakta hoon?";
  if (/^(kaise (ho|hain)|kya haal hai|kaisy ho|कैसे हो)$/.test(text))
    return "Main theek hoon, shukriya! Aap kaise hain?";
  if (/^(thanks|thank you|shukriya|thank you so much)$/.test(text)) return "You’re welcome! Happy to help.";
}

export function likelyProjectInquiry(value: string) {
  return !explicitRequest(value) && /\b(?:we (?:need|run|own|operate)|our (?:team|company|store|business)|my business|i need|looking to hire|(?:can|could) (?:aamir|you) (?:build|develop|help) (?:it|this|us))\b/i.test(value) &&
    /\b(?:crm|website|app|automation|platform|chatbot|dashboard|developer)\b/i.test(value);
}

export const clientFaq = [
  { question: "What kind of software does Aamir build?", short: "Skills", keywords: /skill|stack|technolog|build|service/i,
    answer: "Aamir builds AI tools that retrieve answers from documents and videos, as well as full-stack web applications. His tools include Python, FastAPI, React, Next.js, and PostgreSQL.", links: [] },
  { question: "Which projects can I explore?", short: "Projects", keywords: /project|example|portfolio|work sample/i,
    answer: "VidioMind turns video transcripts into study materials. Jashn.pk connects event vendors and customer inquiries through a CRM. Explore the project pages for architecture and implementation details.", links: ["videomind", "jashn-pk"] },
  { question: "Can I discuss a remote role or request a project quote?", short: "Availability", keywords: /availab|remote|hire|role|quote|pric|cost|budget|timeline|contact|email/i,
    answer: "Aamir is based in Pakistan and is open to remote work, full-time roles, and relocation. Send your project scope and target date through the chat or contact form so he can reply by email.", links: [] },
];

type Turn = { role: string; content: string };

const projectAliases: Record<string, string[]> = {
  "videomind": ["vidiomind", "video mind"],
  "jashn-pk": ["jashn", "jashan"],
  "mgc-sales": ["mgc", "sales assistant"],
  "eco-csr": ["eco csr"],
  "book-rag": ["book analyzer", "book analyser"],
  "cohort9-mern": ["notes app", "cohort 9"],
  "django-aws-app": ["django app", "django cloud"],
  "personal-portfolio-ts": ["typescript portfolio"],
  "os-cpp-project": ["scheduling sim", "kernel simulator"],
};

function namedProject(text: string) {
  return PROJECTS.find(p => [p.id, p.title.split(" — ")[0], ...(projectAliases[p.id] ?? [])]
    .some(label => text.includes(label.toLowerCase())));
}

const definitions: Record<string, string> = {
  python: "Python is a general-purpose programming language known for its readable syntax. People use it to automate tasks, build web APIs, and analyze data. For example, a Python script can read a spreadsheet and calculate monthly sales totals.",
  javascript: "JavaScript is a programming language that makes web pages interactive. For example, it can update a shopping cart as you add items. It also runs on servers using runtimes such as Node.js.",
  typescript: "TypeScript adds static type checking to JavaScript. For example, it can flag a call that passes text to a function expecting a number before the code runs.",
  react: "React is a JavaScript library for building user interfaces from reusable components. When data changes, React updates the affected parts of the interface.",
  "node.js": "Node.js is a runtime for running JavaScript outside the browser. A common use is a web server that receives a request, queries a database, and returns JSON.",
  fastapi: "FastAPI is a Python framework for building web APIs. It uses type annotations to validate request data and generate interactive API documentation.",
  sql: "SQL is a language for querying and updating relational databases. For example, a SELECT query can find the orders placed by one customer.",
  postgresql: "PostgreSQL is a relational database system. It stores data in tables and lets you use SQL to query, join, and update records.",
  api: "An API is an interface through which one piece of software requests data or actions from another. For example, a weather app can request a forecast from a weather service’s API.",
  rag: "Retrieval-augmented generation (RAG) retrieves relevant source material and gives it to a language model as context for its answer. For example, a support bot can look up the return policy before answering a refund question.",
  ai: "Artificial intelligence (AI) refers to systems that perform tasks such as recognizing speech, predicting outcomes, or generating text.",
};

export function basicDefinition(question: string) {
  const text = question.toLowerCase().trim().replace(/[?!.]+$/, "").trim();
  const match = text.match(/^(?:what is|what's|define|explain|tell me about)\s+(.+)$/);
  const term = (match?.[1] ?? text).replace(/^(?:a|an|the)\s+/, "").replace(/\s+(?:programming language|in simple terms|in simple words)$/, "").trim();
  return Object.hasOwn(definitions, term) ? definitions[term] : undefined;
}

export function faqReply(question: string, history: Turn[] = [], projectId?: string) {
  const greeting = greetingReply(question);
  if (greeting) return greeting;
  const text = question.toLowerCase();
  if (explicitRequest(question)) return scopeRedirect;
  const definition = basicDefinition(question);
  if (definition) return definition;
  const employer = EXPERIENCES.find(e => text.includes(e.company.split(" ")[0].toLowerCase()));
  if (employer) return [employer.role + " at " + employer.company + " (" + employer.period + ").", ...employer.points].join(" ");
  if (/certif|credential|course/.test(text)) return CERTIFICATIONS.map(c => c.title + " — " + c.issuer).join("\n");
  if (/experience|internship|career|worked (?:at|for)|previous roles/.test(text)) {
    return EXPERIENCES.map(e => e.role + " at " + e.company + " (" + e.period + ")").join("\n");
  }
  const tech = /stack|built with|tools|technolog|framework/.test(text);
  const architecture = /how|architecture|pipeline|implementation|kaise|kais[ae]y|process/.test(text);
  const followUp = tech || architecture || /\b(it|that|this|its|isme|iska|uska|iski|uski)\b/.test(text);
  let project = namedProject(text);
  if (!project && followUp) {
    for (const turn of history.slice(-4).reverse()) {
      if (turn.role !== "user") continue;
      project = namedProject(turn.content.toLowerCase());
      if (project) break;
    }
    project ??= PROJECTS.find(p => p.id === projectId);
  }
  if (project) {
    let answer = project.summary;
    if (tech) answer = project.title + " uses " + project.tags.join(", ") + ".";
    else if (architecture) answer = project.architectureOverview;
    else if (/feature|highlight|deliverable/.test(text)) answer = project.highlights.join("\n");
    else if (/source|github|repo/.test(text)) answer = project.githubUrl ?? "A public source repository is not listed for this project.";
    return answer + "\n/projects/" + project.id;
  }
  if (/\brag\b/.test(text) && /what is|explain|kya|mean|how does/.test(text)) {
    return "Retrieval-augmented generation (RAG) looks up relevant passages before a model writes an answer. For example, Aamir’s Book Analyzer retrieves passages from book chapters so readers can check an answer against its source.\n/projects/book-rag";
  }
  if (/\b(app|website|dashboard|crm|platform|chatbot|pipeline|automation)\b/.test(text) &&
      /\b(my|our|we need|i need|can aamir|can he|mera|meri|hamara)\b/.test(text)) {
    return "Aamir can help design the data model, build APIs, and connect them to a web interface. His Jashn.pk work connects customer inquiries with a CRM. Which workflow would you like to build first?\n/projects/jashn-pk";
  }
  const matches = PROJECTS.filter(p => p.tags.some(tag => text.includes(tag.toLowerCase())));
  if (matches.length && /\b(projects?|portfolio|repositories|repos|case studies|experience|examples of (?:his|your) work)\b/i.test(text)) return matches.slice(0, 3).map(p => p.summary + "\n/projects/" + p.id).join("\n\n");
  if (/^(?:location|based where)[?!. ]*$/.test(text) || /(?:aamir|you|he|aap|woh).*(?:based|located|kahan)|(?:where|kahan).*(?:aamir|you|he\b|aap)/.test(text)) return "Aamir is based in " + PROFILE.location + ". " + PROFILE.availability + ".";
  if (/who (?:is aamir|are you)|introduce (?:aamir|yourself)|about aamir|aamir (?:kaun|kon)/.test(text)) return PROFILE.bio;
  const faq = clientFaq.find(f => f.question.toLowerCase() === text || f.short.toLowerCase() === text) ??
    clientFaq.find(f => f.keywords.test(text));
  if (faq) return [faq.answer, ...faq.links.map(id => "/projects/" + id)].join("\n");
  return scopeRedirect;
}
