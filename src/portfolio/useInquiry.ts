import { formatConversation, type ChatTurn } from "./chatTranscript";
import { useRef, useState } from "react";

const empty = { name: "", email: "", subject: "", message: "" };
type Draft = typeof empty;

export function useInquiry() {
  const [draft, setDraft] = useState<Draft>(empty);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const inFlight = useRef(false);
  const attempt = useRef({ body: "", key: "" });

  function update(fields: Partial<Draft>) {
    if (inFlight.current) return;
    setDraft(previous => ({ ...previous, ...fields }));
    setStatus("idle");
    setErrorMsg("");
  }

  async function send(conversation?: ChatTurn[]) {
    if (inFlight.current || status === "sent") return;
    inFlight.current = true;
    setStatus("sending");
    setErrorMsg("");
    try {
      const body = JSON.stringify({ ...draft,
        ...(conversation?.length ? { kind: "chatLead", message: draft.message + "\n\n" + formatConversation(conversation) } : {}),
        subject: draft.subject.trim() || "Portfolio Inquiry" });
      if (attempt.current.body !== body) attempt.current = { body, key: crypto.randomUUID() };
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json", "Idempotency-Key": attempt.current.key },
        body, signal: AbortSignal.timeout(22000),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true) throw new Error(result?.message || "Could not submit your inquiry. Please try again.");
      setStatus("sent");
    } catch (error) {
      setStatus("error");
      setErrorMsg(error instanceof Error ? error.message : "Please try again.");
    } finally { inFlight.current = false; }
  }

  function reset() {
    if (inFlight.current) return;
    attempt.current = { body: "", key: "" };
    update(empty);
  }
  return { draft, status, errorMsg, update, send, reset };
}
export type Inquiry = ReturnType<typeof useInquiry>;
