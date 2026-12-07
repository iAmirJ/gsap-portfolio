import { rateLimit } from "../server/rateLimit.js";
const EMAIL_PATTERN = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function inquiryHtml({ name, email, subject, message }) {
  const text = value => escapeHtml(value).replace(/\r?\n/g, "<br>");
  const paragraphs = message.trim().split(/\r?\n\r?\n/).map(block => {
    const turn = block.match(/^(Visitor|Assistant): ([\s\S]*)$/);
    if (!turn) return `<p style="margin:0 0 16px">${text(block)}</p>`;
    const accent = turn[1] === "Visitor" ? "#047857" : "#475569";
    return `<p style="border-left:3px solid ${accent};padding:4px 12px;margin:0 0 16px"><strong style="color:${accent}">${turn[1]}</strong><br>${text(turn[2])}</p>`;
  }).join("");
  return `<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="margin:0;background:#f1f5f9;color:#172033;font:16px/1.55 Arial,sans-serif">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center" style="padding:12px">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background:#fff;table-layout:fixed;text-align:left">
<tr><td style="padding:20px;background:#064e3b;color:white"><small>Aamir Javed · Portfolio</small><h1 style="font-size:22px;margin:6px 0 0;overflow-wrap:anywhere">${text(subject || "New project inquiry")}</h1></td></tr>
<tr><td style="padding:16px 20px;background:#ecfdf5;word-break:break-word"><strong>${text(name)}</strong><br>Reply email: ${email ? text(email) : "Not provided"}</td></tr>
<tr><td style="padding:20px;overflow-wrap:anywhere;word-break:break-word">${paragraphs}</td></tr>
</table></td></tr></table></body></html>`;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ success: false, message: "Method not allowed." });
  }

  const body = req.body || {};
  const { name, email, message } = body;
  const lead = body.kind === "chatLead";
  const subject = body.subject ?? "";
  if (
    [name, email, message, subject].some((value) => typeof value !== "string") ||
    !name.trim() || !message.trim() || (!(lead && email === "") && !EMAIL_PATTERN.test(email.trim())) ||
    /[\r\n]/.test(email + name + subject) ||
    name.length > 200 || email.length > 254 || subject.length > 300 || message.length > (lead ? 150000 : 10000)
  ) {
    return res.status(400).json({ success: false, message: "Please provide a valid name, email, subject and message." });
  }

  const requestKey = req.headers?.["idempotency-key"];
  if (requestKey && (typeof requestKey !== "string" || !/^[a-f0-9-]{36}$/i.test(requestKey))) {
    return res.status(400).json({ success: false, message: "Invalid inquiry reference." });
  }

  const wait = await rateLimit("contact", req.headers?.["x-vercel-forwarded-for"] ?? req.headers?.["x-forwarded-for"], req.socket?.remoteAddress);
  if (wait) {
    res.setHeader("Retry-After", String(wait));
    return res.status(429).json({ success: false, message: "Please wait " + Math.ceil(wait / 60) + " min before sending another inquiry." });
  }
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const recipient = process.env.RECIPIENT_EMAIL || "amirjaved1925@gmail.com";
  if (!apiKey || !from) {
    console.error("Contact email requires RESEND_API_KEY and RESEND_FROM_EMAIL.");
    return res.status(503).json({ success: false, message: "Email service is temporarily unavailable. Please email us directly." });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}`,
        ...(requestKey ? { "Idempotency-Key": "portfolio/" + requestKey } : {}),
      },
      signal: AbortSignal.timeout(15000),
      body: JSON.stringify({
        from,
        to: [recipient],
        ...(email.trim() ? { reply_to: email.trim() } : {}),
        subject: subject.trim() ? `[Portfolio] ${subject.trim()}` : `[Portfolio] New inquiry from ${name.trim()}`,
        html: inquiryHtml({ name, email, subject, message }),
        text: `Name: ${name.trim()}\nEmail: ${email.trim() || "Not provided"}\nSubject: ${subject.trim() || "General inquiry"}\n\n${message.trim()}`,
      }),
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || !data?.id) {
      console.error("Resend rejected contact email:", response.status, data?.name);
      return res.status(502).json({ success: false, message: "Your message could not be sent. Please try again or email us directly." });
    }
    return res.status(200).json({ success: true, message: "Your message has been submitted successfully." });
  } catch (error) {
    console.error("Contact email request failed:", error.name);
    return res.status(502).json({ success: false, message: "Your message could not be sent. Please try again or email us directly." });
  }
}