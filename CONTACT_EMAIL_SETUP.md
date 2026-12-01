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