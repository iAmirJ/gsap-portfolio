import BackToTopButton from "./BackToTopButton";
import { accompanyingText, messageAddresses, redactAddresses, replyEmail, type ChatTurn as Turn } from "./chatTranscript";
import { useChatLead } from "./useChatLead";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { clientFaq, explicitRequest, faqReply, likelyProjectInquiry } from "./clientFaq";
import { PROFILE, PROJECTS } from "./portfolioData";
import type { Inquiry } from "./useInquiry";
import "./chat.css";

const emailPattern = /[^\s@<>(),;]+@[^\s@<>(),;]+\.[a-z]{2,}/i;
const contactIntent = /\b(?:(?:email|message|contact) (?:to )?a{1,2}mir|send (?:a |my |an )?(?:message|inquiry|email)|(?:want|like|need) to (?:hire|contact|email) (?:you|him|aamir))\b/i;

const callbackCue = /\b(?:my (?:phone|mobile|whatsapp|contact)?\s*number|call me|reach me by phone|mera (?:phone |mobile |whatsapp )?number)\b/i;
const phoneToken = /(?<![\w+])\+?\d(?:[\s().-]*\d){6,14}(?![\s().-]*\d|\w)/g;

function callbackNumber(value: string, awaiting: boolean) {
  const matches = [...value.matchAll(phoneToken)];
  if (matches.length !== 1) return "";
  const match = matches[0];
  const prefix = value.slice(0, match.index).trim();
  return (awaiting && /^(?:(?:sure|yes|okay|ok|it's|it is|here it is|here you go)[\s,:-]*)*$/i.test(prefix)) || callbackCue.test(prefix) || /(?:phone|mobile|whatsapp|number|call|reach me)(?: me)?(?: at| on| is)?\s*[:=-]?$/i.test(prefix)
    ? match[0] : "";
}

function ChatText({ text }: { text: string }) {
  return <>{text.split(/((?:https:\/\/amirj\.vercel\.app)?\/projects\/[a-z0-9-]+)/g).map((part, i) => {
    const project = PROJECTS.find(p => part === "/projects/" + p.id || part === "https://amirj.vercel.app/projects/" + p.id);
    return project ? <a key={i} href={"/projects/" + project.id}>{project.title}</a> : part;
  })}</>;
}

export default function PortfolioChat({
  inquiry,
  projectId,
}: {
  inquiry: Inquiry;
  projectId?: string;
}) {
  const [shiftedUp, setShowBackToTop] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop((window.scrollY || document.documentElement.scrollTop) > 260);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"chat" | "inquiry">("chat");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const followUp = useChatLead();
  const [hint, setHint] = useState("");
  const [editing, setEditing] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const pending = useRef(false);
  const { draft, update, status } = inquiry;
  const step = !draft.name.trim() ? "name" : !draft.email.trim() || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(draft.email) ? "email" : !draft.message.trim() ? "message" : "review";
  const prompt = { name: "What name should Aamir use when he replies?", email: "Which email address should Aamir reply to?", message: "What would you like Aamir to know about your project or role?", review: "Review your inquiry" }[step];

  useEffect(() => { if (open) panel.current?.focus({ preventScroll: true }); }, [open]);
  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; }, [open, turns, thinking, mode, step]);

  useEffect(() => {
    if (!open || !panel.current) return;
    const root = panel.current.parentElement!;
    const viewport = window.visualViewport;
    function fit() {
      const atEnd = log.current && log.current.scrollHeight - log.current.clientHeight - log.current.scrollTop < 8;
      root.style.setProperty("--chat-visible-height", (viewport?.height ?? window.innerHeight) + "px");
      root.style.setProperty("--chat-visible-top", (viewport?.offsetTop ?? 0) + "px");
      if (atEnd && log.current) log.current.scrollTop = log.current.scrollHeight;
    }
    fit();
    viewport?.addEventListener("resize", fit);
    viewport?.addEventListener("scroll", fit);
    window.addEventListener("resize", fit);
    return () => {
      viewport?.removeEventListener("resize", fit);
      viewport?.removeEventListener("scroll", fit);
      window.removeEventListener("resize", fit);
    };
  }, [open]);

  function close() { setOpen(false); requestAnimationFrame(() => launcher.current?.focus({ preventScroll: true })); }
  function startInquiry(brief = "") {
    if (status === "sent") inquiry.reset();
    const address = brief.match(emailPattern)?.[0];
    const name = brief.match(/\b(?:my name is|mera naam)\s+([\p{L}][\p{L} '-]{0,60}?)(?=[,.!;\n]|\s+(?:and|aur|my email|email)|$)/iu)?.[1]?.trim();
    const isBrief = brief.replace(emailPattern, "").trim().length > 12 &&
      !/^(?:(?:please|how (?:can|do) i) )?(?:email|contact|hire|reach) aamir[.!? ]*$/i.test(brief);
    const fields = {
      ...(isBrief ? { message: draft.message && status !== "sent" ? draft.message + "\n" + brief : brief } : {}),
      ...(address ? { email: address } : {}), ...(name ? { name } : {}),
      ...(!draft.subject || status === "sent" ? { subject: projectId ? "Inquiry about " + (PROJECTS.find(p => p.id === projectId)?.title ?? projectId) : "Portfolio Inquiry" } : {}),
    };
    update(fields);
    followUp.dismiss();
    setMode("inquiry"); setEditing(false); setHint(""); setInput("");
  }

  async function sendLead(email: string, conversation = turns, phone = "", direct = false) {
    const initial = direct ? { at: new Date().toISOString(), projectId, email, callback: true } : undefined;
    if (await followUp.send(email, conversation, phone, initial)) {
      setTurns(prev => [...prev, { role: "assistant", content: phone
        ? "I’ve sent your conversation to Aamir. He can reach you at " + phone + ". Is there anything else you’d like help with?" : email
        ? "Your project inquiry has been submitted to Aamir. He can reply to " + email + "."
        : "Your project inquiry has been submitted to Aamir without a reply address." }]);
    }
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    const value = input.trim();
    if (!value || followUp.sending || (mode === "chat" && pending.current)) return;
    if (mode === "inquiry") {
      if (step === "review") return;
      const fieldValue = step === "email" ? replyEmail(value) : value;
      if (!fieldValue) { setHint("Enter an email address where Aamir can reply."); return; }
      update({ [step]: fieldValue }); setInput(""); setHint(""); return;
    }
    if (followUp.sending) return;
    const replyAddress = replyEmail(value);
    const callbackRequest = callbackCue.test(value) && (contactIntent.test(value) || /^(?:please )?call me\b/i.test(value) || !!followUp.lead);
    const awaiting = !!followUp.lead?.callback;
    const phone = callbackNumber(value, awaiting);
    if (phone && (callbackRequest || followUp.lead)) {
      let conversation: Turn[] = [...turns, { role: "user", content: value }];
      const question = value.slice(value.indexOf(phone) + phone.length).replace(/^[\s.,;:-]+(?:and\s+)?/i, "").trim();
      if (question) conversation = await ask(value, question) ?? conversation;
      setInput(""); setTurns(conversation);
      await sendLead(replyEmail(value), conversation, phone, !followUp.lead);
      return;
    }
    if (!messageAddresses(value).length && (callbackRequest || (awaiting && /^[+\d(). -]+$/.test(value)))) {
      setInput("");
      setTurns([...turns, { role: "user", content: value }, { role: "assistant", content:
        "I can email Aamir our conversation and ask him to call you about your project. What phone or WhatsApp number should he use? Include your country code if you’re outside Pakistan." }]);
      followUp.offer([value], projectId, true);
      return;
    }
    if (followUp.lead && /^(?:please )?send(?: it| the brief)? without (?:an? |my )?(?:email|contact details)[.!]?$/i.test(value)) {
      const conversation: Turn[] = [...turns, { role: "user", content: value }];
      setTurns(conversation); setInput(""); await sendLead("", conversation); return;
    }
    if (followUp.lead) {
      const addresses = messageAddresses(value);
      if (addresses.length) {
        const question = accompanyingText(value);
        const conversation: Turn[] = [...turns, { role: "user", content: value }];
        setInput("");
        const transcript = question ? await ask(value, question) : conversation;
        if (!transcript) return;
        setTurns(transcript);
        if (addresses.length === 1) await sendLead(addresses[0], transcript);
        else setTurns([...transcript, { role: "assistant", content: "Which one of those email addresses should Aamir reply to?" }]);
        return;
      }
    }
    if (!explicitRequest(value) && ((contactIntent.test(value) && !/\b(?:know|learn|see|understand) (?:more |about )/i.test(value)) || replyAddress)) { startInquiry(value); return; }
    await ask(value);
  }

  async function ask(value: string, question = value) {
    if (pending.current || followUp.sending) return;
    const messages: Turn[] = [...turns, { role: "user", content: value }];
    setInput("");
    if (/^(?:projects|which projects can i explore)[?.!]*$/i.test(question.trim())) {
      const entries = PROJECTS.map(project => project.summary + "\n/projects/" + project.id);
      const transcript: Turn[] = [...messages, { role: "assistant", content: ["Explore Aamir’s project pages:", ...entries].join("\n\n") }];
      setTurns(transcript);
      return transcript;
    }
    setTurns(messages); pending.current = true; setThinking(true);
    let reply = faqReply(question, turns, projectId);
    const recent: Turn[] = [...turns.slice(-10), { role: "user", content: question }];
    let queries = likelyProjectInquiry(value) ? [value] : [];
    try {
      const response = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: recent.map(m => ({ ...m, content: redactAddresses(m.content).replace(phoneToken, "[number supplied]").slice(0, 1200) })), projectId }), signal: AbortSignal.timeout(12000) });
      const data = response.ok || response.status === 429 ? await response.json() : null;
      if (typeof data?.answer === "string" && data.answer) reply = data.answer;
      if (data) queries = Array.isArray(data.leadMessages)
        ? recent.filter((m, i) => m.role === "user" && data.leadMessages.includes(i)).map(m => m.content) : [];

    } catch { /* The local FAQ and project inquiry still work offline. */ }
    finally { pending.current = false; setThinking(false); }
    const transcript: Turn[] = [...messages, { role: "assistant", content: reply }];
    followUp.offer(queries, projectId);
    setTurns(transcript);
    return transcript;
  }

  const review = mode === "inquiry" && (editing || step === "review");
  return <><div className={`portfolio-chat ${open ? "chat-open" : ""} ${shiftedUp && !open ? "is-shifted" : ""}`.trim()}>
    {open && <section ref={panel} tabIndex={-1} id="portfolio-chat-panel" role="dialog" aria-label="Aamir’s Assistant"
      onKeyDown={e => { if (e.key === "Escape") { e.preventDefault(); close(); } }}>
      <header className="chat-header">
        <img src="/assets/imgs/aamir-avatar.jpg" width="38" height="38" alt="" />
        <div><strong>Aamir’s Assistant</strong><small>{mode === "inquiry" ? "Project inquiry" : "AI Bot"}</small></div>
        <button type="button" onClick={close} aria-label="Close chat">×</button>
      </header>
      {mode === "chat" ? <>
        <div className="chat-log" role="log" ref={log} aria-label="Conversation" aria-live="polite">
          <p className="chat-bubble">Hi! I’m Aamir’s personal assistant. What are you building, and where are you stuck? I can help you think through the problem and show you relevant work Aamir has done.</p>
          {turns.map((turn, i) => <p key={i} className={"chat-bubble " + turn.role}><ChatText text={turn.content} /></p>)}
          {followUp.lead && <div className="chat-bubble">
            {followUp.lead.callback ? <p>{followUp.lead.phone ? "Your callback inquiry is ready to retry." : "You can also keep chatting or send the conversation without contact details."}</p> : <p>I can email this conversation to Aamir so he has your project details. Which email should he reply to? Type it below to send your brief, or choose an option.</p>}
            <div className="chat-options">
              {followUp.lead.phone && <button disabled={followUp.sending || thinking} onClick={() => void sendLead(followUp.lead!.email, turns, followUp.lead!.phone)}>Retry callback inquiry</button>}
              {followUp.lead.email && <button disabled={followUp.sending || thinking} onClick={() => void sendLead(followUp.lead!.email)}>Send with {followUp.lead.email}</button>}
              <button disabled={followUp.sending || thinking} onClick={() => void sendLead("")}>Send without email</button>
              <button disabled={followUp.sending || thinking} onClick={followUp.dismiss}>Keep chatting</button>
            </div>
            {followUp.sending && <small role="status">Sending your brief…</small>}
            {followUp.error && <small role="alert">{followUp.error}</small>}
          </div>}
          {thinking && <p className="chat-state">Thinking…</p>}
        </div>
        <div className="chat-options">{clientFaq.map(f => <button disabled={thinking || followUp.sending} key={f.short} onClick={() => void ask(f.question)}>{f.short}</button>)}
          <button className="chat-contact" disabled={thinking || followUp.sending} onClick={() => startInquiry()}>Email Aamir ↗</button></div>
      </> : <div className="chat-inquiry">
        <button className="chat-back" onClick={() => { setMode("chat"); setInput(""); setHint(""); }}>← Back to chat</button>
        {status === "sent" ? <div role="status"><strong>Inquiry submitted</strong><p>Aamir can reply directly to {draft.email}.</p>
          <button className="chat-action" onClick={() => startInquiry()}>New inquiry</button></div>
          : review ? <form onSubmit={e => { e.preventDefault(); void inquiry.send(turns); }}>
            <strong>Review your inquiry</strong>
            {turns.length > 0 && <p>Your conversation with the assistant will be included.</p>}
            <fieldset disabled={status === "sending"}><label>Name<input required maxLength={200} autoComplete="name" value={draft.name} onChange={e => { setEditing(true); update({ name: e.target.value }); }} /></label>
            <label>Reply email<input required type="email" maxLength={254} autoComplete="email" value={draft.email} onChange={e => { setEditing(true); update({ email: e.target.value }); }} /></label>
            <label>Message<textarea required maxLength={10000} rows={3} value={draft.message} onChange={e => { setEditing(true); update({ message: e.target.value }); }} /></label>
            {status === "error" && <p role="alert">{inquiry.errorMsg} You can also email <a href={"mailto:" + PROFILE.email}>{PROFILE.email}</a>.</p>}
            <button className="chat-action" type="submit">{status === "sending" ? "Sending…" : "Send inquiry to Aamir"}</button></fieldset>
          </form> : <><p className="chat-bubble">{prompt}</p><small>Your details go to Aamir when you press Send.</small></>}
      </div>}
      {(mode === "chat" || (!review && status !== "sent")) && <form className="chat-composer" onSubmit={submit}>
        <label className="visually-hidden" htmlFor="portfolio-chat-input">{mode === "chat" ? "Ask a portfolio question" : prompt}</label>
        <input id="portfolio-chat-input" value={input} onChange={e => setInput(e.target.value)}
          maxLength={mode === "chat" ? 1200 : step === "name" ? 200 : step === "email" ? 254 : 10000}
          type={mode === "inquiry" && step === "email" ? "email" : "text"}
          placeholder={mode === "chat" ? "Ask a question…" : "Your " + step + "…"} required />
        <button type="submit" aria-label="Send chat reply" disabled={followUp.sending || (mode === "chat" && thinking) || !input.trim()}>↑</button>
        {hint && <small role="alert">{hint}</small>}
      </form>}
    </section>}
    <button type="button" className="chat-launcher" aria-label={open ? "Close portfolio assistant" : "Open portfolio assistant"}
      aria-expanded={open} aria-controls={open ? "portfolio-chat-panel" : undefined} ref={launcher} onClick={() => open ? close() : setOpen(true)}>
      <span className="chat-launcher-tooltip" aria-hidden="true">Ask Aamir&apos;s AI</span>
      <span className="chat-launcher-ring" aria-hidden="true" />
      <svg className="chat-launcher-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {open ? <path d="m6 6 12 12M18 6 6 18"/> : <g data-icon="robot"><path d="M12 6V3m-8 9H2m20 0h-2"/><rect x="4" y="6" width="16" height="14" rx="4"/><circle className="bot-eye" cx="8.5" cy="12" r="1.15" fill="currentColor"/><circle className="bot-eye" cx="15.5" cy="12" r="1.15" fill="currentColor"/><path d="M9.5 16h5"/><circle className="bot-antenna" cx="12" cy="2.5" r="1.1" fill="currentColor"/></g>}
      </svg>
    </button>
  </div><BackToTopButton visible={shiftedUp && !open} /></>;
}
