# Contact email setup on Vercel

The contact form sends only through Resend. There is no FormSubmit or SMTP fallback.

Set these server-side environment variables for Production in Vercel, then redeploy:

- RESEND_API_KEY: your Resend sending API key (never use a VITE_ prefix).
- RESEND_FROM_EMAIL: Portfolio Contact <contact@your-verified-domain.com>
- RECIPIENT_EMAIL: amirjaved1925@gmail.com

Replace the sender with an address on a domain verified in the same Resend account as the key.
Add the DNS records shown in Resend > Domains and wait for verification.
The onboarding@resend.dev test sender can only send to the Resend account email.
A key from a different account therefore needs a verified sender domain to send to the recipient above.

Reply-To is the visitor email, so Reply in Gmail addresses the visitor.
A successful API response means Resend accepted the message, not confirmed inbox delivery.
Check Resend email logs for delivery or rejection details after a production test.
## Portfolio assistant

The homepage and project pages share a chat widget. For AI answers, create a key in the [Groq Console](https://console.groq.com/keys) on the Free plan. Set `GROQ_API_KEY` in Vercel under the project's **Settings → Environment Variables → Production**, then redeploy. Keep this key server-side.

The chat uses local portfolio FAQs when the key is missing, the free quota is exhausted, or the provider is unavailable. Visitors can review and send their inquiry from chat using the same Resend configuration as the contact form. Inquiry fields are collected in the browser and submitted to `/api/contact`. Resend sets the visitor's email as Reply-To.

When a visitor describes a real project, the assistant offers to forward the chronological chat transcript (visitor questions and assistant replies) and inquiry time (Asia/Karachi). Replying with an email address submits the brief. Visitors can also send without an address or keep chatting. An anonymous brief omits Reply-To and redacts email addresses throughout the transcript. Exceptionally long transcripts retain the beginning and end with an explicit omission marker.
