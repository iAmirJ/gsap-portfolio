import nodemailer from "nodemailer";

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS,PATCH,DELETE,POST,PUT");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version"
  );

  if (req.method === "OPTIONS") {
    res.status(200).end();
    return;
  }

  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Method not allowed. Use POST." });
  }

  try {
    const { name, email, subject, message } = req.body || {};

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: name, email, and message are required.",
      });
    }

    const recipient = process.env.RECIPIENT_EMAIL || "amirjaved1925@gmail.com";
    const smtpUser = process.env.SMTP_USER || process.env.GMAIL_USER;
    const smtpPass = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD;
    const resendApiKey = process.env.RESEND_API_KEY;

    // 1. Direct SMTP via Nodemailer (Gmail App Password or custom SMTP)
    if (smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: Number(process.env.SMTP_PORT) || 465,
        secure: process.env.SMTP_SECURE !== "false", // true for 465, false for other ports
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const mailSubject = subject ? `[Portfolio] ${subject}` : `[Portfolio] New Inquiry from ${name}`;

      await transporter.sendMail({
        from: `"${name}" <${smtpUser}>`,
        replyTo: email,
        to: recipient,
        subject: mailSubject,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || "N/A"}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff;">
            <div style="border-bottom: 2px solid #10b981; padding-bottom: 12px; margin-bottom: 20px;">
              <h2 style="color: #0f172a; margin: 0; font-size: 20px;">New Portfolio Inquiry</h2>
              <span style="color: #64748b; font-size: 13px;">Received via Aamir Javed's Portfolio</span>
            </div>
            
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
              <tr>
                <td style="padding: 8px 0; color: #64748b; font-size: 14px; width: 100px;"><strong>From:</strong></td>
                <td style="padding: 8px 0; color: #0f172a; font-size: 14px;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b; font-size: 14px;"><strong>Email:</strong></td>
                <td style="padding: 8px 0; color: #0f172a; font-size: 14px;"><a href="mailto:${email}" style="color: #10b981; text-decoration: none;">${email}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b; font-size: 14px;"><strong>Subject:</strong></td>
                <td style="padding: 8px 0; color: #0f172a; font-size: 14px;">${subject || "General Inquiry"}</td>
              </tr>
            </table>

            <div style="background-color: #f8fafc; border-radius: 8px; padding: 16px; border: 1px solid #e2e8f0;">
              <h4 style="margin: 0 0 10px; color: #334155; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em;">Message Content</h4>
              <p style="margin: 0; color: #0f172a; font-size: 15px; line-height: 1.6; white-space: pre-wrap;">${message}</p>
            </div>

            <p style="margin-top: 24px; font-size: 12px; color: #94a3b8; text-align: center;">
              You can reply directly to this email to respond to ${name}.
            </p>
          </div>
        `,
      });

      return res.status(200).json({
        success: true,
        message: "Your message has been delivered directly to Aamir's inbox.",
      });
    }

    // 2. Resend API support (if RESEND_API_KEY is supplied)
    if (resendApiKey) {
      const mailSubject = subject ? `[Portfolio] ${subject}` : `[Portfolio] New Inquiry from ${name}`;
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: [recipient],
          reply_to: email,
          subject: mailSubject,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || "N/A"}\n\nMessage:\n${message}`,
        }),
      });

      const resendData = await response.json().catch(() => null);
      if (response.ok) {
        return res.status(200).json({
          success: true,
          delivered: true,
          message: "Your message has been delivered via Resend.",
        });
      }

      console.error("Resend API error:", resendData);
      return res.status(response.status || 502).json({
        success: false,
        delivered: false,
        message: resendData?.message || "Resend failed to send the email.",
      });
    }

    // 3. If environment variables are not yet configured in Vercel project settings,
    // return 503 so the client knows live SMTP is not configured yet.
    console.warn("SMTP_USER and SMTP_PASS (or RESEND_API_KEY) are not yet configured in Vercel environment variables.");
    return res.status(503).json({
      success: false,
      delivered: false,
      message: "Email service not configured yet. Add SMTP_USER & SMTP_PASS (or RESEND_API_KEY) in Vercel environment variables.",
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error occurred while sending email.",
    });
  }
}
