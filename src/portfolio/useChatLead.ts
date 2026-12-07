import { formatConversation, type ChatTurn } from "./chatTranscript";
import { useRef, useState } from "react";

type Lead = { at: string; email: string; projectId?: string; callback?: boolean; phone?: string };
const address = /[^\s@<>(),;]+@[^\s@<>(),;]+\.[a-z]{2,}/i;

export function useChatLead() {
  const [lead, setLead] = useState<Lead | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const notified = useRef(false);
  const busy = useRef(false);
  const attempt = useRef({ body: "", key: "" });

  function offer(queries: string[], projectId?: string, callback = false) {
    if (!queries.length || (notified.current && !callback) || busy.current) return;
    if (callback) notified.current = false;
    setLead(prev => {
      return { ...prev, callback: callback || prev?.callback, at: prev?.at ?? new Date().toISOString(), projectId: prev?.projectId ?? projectId,
        email: prev?.email || queries.join(" ").match(address)?.[0] || "" };
    });
  }

  async function send(email: string, turns: ChatTurn[], phone = "", explicitCallback?: Lead) {
    const inquiry = explicitCallback ?? lead;
    if (!inquiry || busy.current || (notified.current && !explicitCallback)) return false;
    busy.current = true; setSending(true); setError("");
    setLead({ ...inquiry, email, phone });
    try {
      const time = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "long", timeZone: "Asia/Karachi" }).format(new Date(inquiry.at));
      const body = JSON.stringify({ kind: "chatLead", name: "Chat visitor", email, subject: "Project inquiry from Aamir’s Assistant",
        message: ["Inquiry time (Pakistan): " + time, "Page: " + (inquiry.projectId ? "/projects/" + inquiry.projectId : "/"),
          ...(phone ? ["Callback number: " + phone] : []), "", formatConversation(turns, !email)].join("\n") });
      if (attempt.current.body !== body) attempt.current = { body, key: crypto.randomUUID() };
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json",
        "Idempotency-Key": attempt.current.key }, body, signal: AbortSignal.timeout(22000) });
      if (response.status === 429) {
        const minutes = Math.max(1, Math.ceil(Number(response.headers.get("Retry-After")) / 60));
        setError("Please wait " + minutes + " min before sending another inquiry."); return false;
      }
      if (!response.ok || (await response.json()).success !== true) throw new Error();
      notified.current = true; setLead(null); return true;
    } catch {
      setError("Your brief couldn’t be sent. Please try again."); return false;
    } finally { busy.current = false; setSending(false); }
  }
  function dismiss() { if (!busy.current) { setLead(null); setError(""); } }
  return { lead, offer, send, sending, error, dismiss };
}
