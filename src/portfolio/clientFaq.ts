import { PROJECTS } from "./portfolioData";

export const clientFaq = [
  { question: "What kind of software does Aamir build?", short: "Skills", keywords: /skill|stack|technolog|build|service/i,
    answer: "Aamir builds AI tools that retrieve answers from documents and videos, as well as full-stack web applications. His tools include Python, FastAPI, React, Next.js, and PostgreSQL.", links: [] },
  { question: "Which projects can I explore?", short: "Projects", keywords: /project|example|portfolio|work sample/i,
    answer: "VidioMind turns video transcripts into study materials. Jashn.pk connects event vendors and customer inquiries through a CRM. Explore the project pages for architecture and implementation details.", links: ["videomind", "jashn-pk"] },
  { question: "Can I discuss a remote role or request a project quote?", short: "Availability", keywords: /availab|remote|hire|role|quote|pric|cost|budget|timeline|contact|email/i,
    answer: "Aamir is based in Pakistan and is open to remote work, full-time roles, and relocation. Send your project scope and target date through the chat or contact form so he can reply by email.", links: [] },
];

export function faqReply(question: string) {
  const text = question.toLowerCase();
  const project = PROJECTS.find(p => text.includes(p.id) || text.includes(p.title.split(" — ")[0].toLowerCase()) ||
    (p.id === "jashn-pk" && text.includes("jashn")));
  if (project) return project.summary + "\n/projects/" + project.id;
  const faq = clientFaq.find(f => f.short.toLowerCase() === text || f.keywords.test(text));
  if (faq) return [faq.answer, ...faq.links.map(id => "/projects/" + id)].join("\n");
  return "I can help with Aamir’s skills, projects, and availability. Choose a topic below or use Email Aamir to discuss your question directly.";
}
