import { faqReply } from "../src/portfolio/clientFaq.js";
import { PROFILE, PROJECTS, EXPERIENCES, SKILL_GROUPS } from "../src/portfolio/portfolioData.js";

const facts = {
  profile: { name: PROFILE.name, bio: PROFILE.bio, availability: PROFILE.availability, email: PROFILE.email },
  projects: PROJECTS.map(({ id, title, summary, tags }) => ({ title, summary, tags, path: "/projects/" + id })),
  experience: EXPERIENCES.map(({ company, role, period }) => ({ company, role, period })),
  skills: SKILL_GROUPS.map(group => group.items),
};
const instructions = "Answer prospective clients about Aamir in the language of the question. Use only these public portfolio facts. Answer the specific question first. Use the conversation for follow-ups. You may explain technical concepts in your own words. Keep answers under 90 words. Use plain text and exact project paths when relevant. For quotes, timelines, bookings, or missing details, suggest the Email Aamir button. You cannot send email or confirm an inquiry. Public portfolio: " + JSON.stringify(facts);
let retryAfter = 0;

function json(body: object, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export default {
  async fetch(request: Request) {
    if (request.method !== "POST") return new Response(null, { status: 405, headers: { Allow: "POST" } });
    if (!request.headers.get("content-type")?.includes("application/json")) return json({ error: "JSON required" }, 415);
    if (request.headers.get("sec-fetch-site") === "cross-site") return json({ error: "Invalid origin" }, 403);
    if (Number(request.headers.get("content-length")) > 24000) return json({ error: "Message too long" }, 413);
    const body = await request.json().catch(() => null);
    const messages = body?.messages;
    if (!Array.isArray(messages) || !messages.length || messages.length > 5 ||
      messages.some(item => !item || !["assistant", "user"].includes(item.role) ||
        typeof item.content !== "string" || !item.content.trim() || item.content.length > 1200) ||
      messages.at(-1).role !== "user") return json({ error: "Invalid messages" }, 400);

    const project = PROJECTS.find(item => item.id === body.projectId);
    const reference = faqReply(messages.at(-1).content, messages.slice(0, -1), project?.id);
    const context = [instructions, project && "Current project: " + project.title, "Related portfolio notes: " + reference].filter(Boolean).join("\n");
    const key = process.env.GROQ_API_KEY;
    const fallback = (reason: string) => json({ mode: "faq", reason,
      answer: reference.slice(0, 1200) });
    if (!key?.trim()) return fallback("unconfigured");
    if (Date.now() < retryAfter) return fallback("quota");
    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: { Authorization: "Bearer " + key.trim(), "Content-Type": "application/json" },
        signal: AbortSignal.timeout(9000),
        body: JSON.stringify({
          model: "openai/gpt-oss-20b", temperature: 0.2, reasoning_effort: "low", max_completion_tokens: 640,
          messages: [{ role: "system", content: context }, ...messages.map(({ role, content }) => ({ role, content }))],
        }),
      });
      if (response.status === 429) {
        const seconds = Number(response.headers.get("retry-after")) || 60;
        retryAfter = Date.now() + Math.min(Math.max(seconds, 1), 3600) * 1000;
      }
      if (!response.ok) return fallback(response.status === 429 ? "quota" : [401, 403].includes(response.status) ? "access" : "provider");
      const answer = (await response.json()).choices?.[0]?.message?.content;
      return typeof answer === "string" && answer.trim()
        ? json({ mode: "ai", answer: answer.trim().slice(0, 1200) }) : fallback("empty");
    } catch {
      return fallback("unavailable");
    }
  },
};
