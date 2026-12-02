const EMAIL_PATTERN = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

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