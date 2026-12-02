import { useRef, useState } from "react";

type Lead = { queries: string[]; at: string; email: string; projectId?: string };
const address = /[^\s@<>(),;]+@[^\s@<>(),;]+\.[a-z]{2,}/i;

export function useChatLead() {
  const [lead, setLead] = useState<Lead | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const notified = useRef(false);
  const busy = useRef(false);
  const attempt = useRef({ body: "", key: "" });

  function offer(queries: string[], projectId?: string) {
    if (!queries.length || notified.current || busy.current) return;
    setLead(prev => {
      const combined = [...new Set([...(prev?.queries ?? []), ...queries])].slice(-6);
      return { queries: combined, at: prev?.at ?? new Date().toISOString(), projectId: prev?.projectId ?? projectId,
        email: prev?.email || combined.join(" ").match(address)?.[0] || "" };
    });
  }

  async function send(email: string) {
    if (!lead || busy.current || notified.current) return false;
    busy.current = true; setSending(true); setError("");
    setLead({ ...lead, email });
    try {
      const time = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "long", timeZone: "Asia/Karachi" }).format(new Date(lead.at));
      const body = JSON.stringify({ kind: "chatLead", name: "Chat visitor", email, subject: "Project inquiry from Aamir’s Assistant",
        message: ["Inquiry time (Pakistan): " + time, "Page: " + (lead.projectId ? "/projects/" + lead.projectId : "/"),
          "", "Visitor’s project and questions:", ...lead.queries.map(q => email ? q : q.replace(/[^\s@<>(),;]+@[^\s@<>(),;]+\.[a-z]{2,}/gi, "[email omitted]"))].join("\n") });
      if (attempt.current.body !== body) attempt.current = { body, key: crypto.randomUUID() };
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json",
        "Idempotency-Key": attempt.current.key }, body, signal: AbortSignal.timeout(22000) });
      if (!response.ok || (await response.json()).success !== true) throw new Error();
      notified.current = true; setLead(null); return true;
    } catch {
      setError("Your brief couldn’t be sent. Please try again."); return false;
    } finally { busy.current = false; setSending(false); }
  }
  function dismiss() { if (!busy.current) { setLead(null); setError(""); } }
  return { lead, offer, send, sending, error, dismiss };
}
