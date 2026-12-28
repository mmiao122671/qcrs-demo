/**
 * Cloudflare Pages Function: POST /contact
 *
 * Real email delivery via Resend (https://resend.com). No fake success states.
 *
 * Required environment variables in Cloudflare Pages:
 *   RESEND_API_KEY      - Resend API key
 *   CONTACT_TO_EMAIL    - Destination inbox, e.g. officeadmin@qcrs.ca
 *   CONTACT_FROM_EMAIL  - Verified sender, e.g. QCRS Website <website@qcrs.ca>
 *
 * Optional:
 *   TURNSTILE_SECRET_KEY - Cloudflare Turnstile secret for bot verification
 *
 * If required variables are missing, the function returns HTTP 503 so the UI
 * shows an honest error instead of pretending the message was delivered.
 */

interface Env {
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  TURNSTILE_SECRET_KEY?: string;
}

type ContactPayload = {
  name: string;
  email: string;
  phone: string;
  inquiryType: string;
  message: string;
  website: string;
  formLoadedAt: number;
  turnstileToken?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9\s()+\-.]{7,25}$/;
const rateLimit = new Map<string, number[]>();

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (rateLimit.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= 5) {
    rateLimit.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateLimit.set(ip, recent);
  return false;
}

async function verifyTurnstile(token: string | undefined, secret: string, ip: string) {
  if (!token) return false;
  const body = new URLSearchParams({
    secret,
    response: token,
    remoteip: ip,
  });
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });
  if (!res.ok) return false;
  const data = (await res.json()) as { success?: boolean };
  return data.success === true;
}

export const onRequestPost: (ctx: { request: Request; env: Env }) => Promise<Response> = async ({ request, env }) => {
  if (request.method !== 'POST') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 });
  }

  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return Response.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  // Honeypot: silently accept empty hidden field, reject if filled by a bot.
  if (payload.website && payload.website.trim() !== '') {
    return Response.json({ ok: true });
  }

  // Minimum fill time (2 seconds) to filter instant bot submissions.
  if (typeof payload.formLoadedAt !== 'number' || Date.now() - payload.formLoadedAt < 2000) {
    return Response.json({ error: 'Please take a moment to complete the form.' }, { status: 400 });
  }

  // Server-side validation.
  const name = String(payload.name || '').trim();
  const email = String(payload.email || '').trim();
  const phone = String(payload.phone || '').trim();
  const inquiryType = String(payload.inquiryType || '').trim();
  const message = String(payload.message || '').trim();

  if (name.length < 2 || !EMAIL_RE.test(email) || !inquiryType || message.length < 10) {
    return Response.json({ error: 'Please check the required fields and try again.' }, { status: 400 });
  }
  if (phone && !PHONE_RE.test(phone)) {
    return Response.json({ error: 'Please enter a valid phone number.' }, { status: 400 });
  }

  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  if (isRateLimited(ip)) {
    return Response.json({ error: 'Too many submissions. Please try again later or call our office.' }, { status: 429 });
  }

  if (env.TURNSTILE_SECRET_KEY) {
    const verified = await verifyTurnstile(payload.turnstileToken, env.TURNSTILE_SECRET_KEY, ip);
    if (!verified) {
      return Response.json({ error: 'Spam verification failed. Please refresh the page and try again.' }, { status: 400 });
    }
  }

  if (!env.RESEND_API_KEY || !env.CONTACT_TO_EMAIL || !env.CONTACT_FROM_EMAIL) {
    console.error('Contact form delivery is not configured: set RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL.');
    return Response.json(
      { error: 'The contact form is not configured yet. Please call 902-566-4470 or email officeadmin@qcrs.ca.' },
      { status: 503 },
    );
  }

  const text = [
    'New QCRS website inquiry',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || '(not provided)'}`,
    `Inquiry Type: ${inquiryType}`,
    '',
    'Message:',
    message,
    '',
    `Submitted: ${new Date().toISOString()}`,
  ].join('\n');

  const html = `
    <h2>New QCRS website inquiry</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(phone || '(not provided)')}</p>
    <p><strong>Inquiry Type:</strong> ${escapeHtml(inquiryType)}</p>
    <p><strong>Message:</strong><br/>${escapeHtml(message).replace(/\n/g, '<br/>')}</p>
    <p style="font-size:12px;color:#666;">Submitted: ${new Date().toISOString()}</p>
  `;

  const resend = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: env.CONTACT_FROM_EMAIL,
      to: [env.CONTACT_TO_EMAIL],
      reply_to: email,
      subject: `QCRS Website Inquiry: ${inquiryType}`,
      text,
      html,
    }),
  });

  if (!resend.ok) {
    console.error('Resend delivery failed:', await resend.text());
    return Response.json({ error: 'Delivery failed. Please call our office at 902-566-4470.' }, { status: 502 });
  }

  return Response.json({ ok: true });
};
