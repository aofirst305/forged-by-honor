// ownsite.date email capture endpoint — Vercel serverless function.
// Storage: private Vercel Blob store connected to this project
// (BLOB_READ_WRITE_TOKEN is set by Vercel when the store is connected).
// One private JSON record per signup under list/signups/. No third-party
// list service. Addresses are never written to the public repo.
import { put } from '@vercel/blob';
import { randomUUID } from 'node:crypto';

const CONSENT_TEXT =
  'By joining you agree to receive email from AO First / FORGED BY HONOR at ownsite.date. Unsubscribe any time — honored same day.';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function redirect(res, path) {
  res.statusCode = 303;
  res.setHeader('Location', path);
  res.end();
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Allow', 'POST');
    res.end('Method not allowed');
    return;
  }
  try {
    const body = typeof req.body === 'string' ? Object.fromEntries(new URLSearchParams(req.body)) : (req.body || {});
    // Honeypot: bots fill the hidden field; pretend success, store nothing.
    if (body.website) return redirect(res, '/join.html?joined=1');

    const email = String(body.email || '').trim().toLowerCase().slice(0, 254);
    const src = String(body.src || 'join').replace(/[^\w\-./ ]/g, '').slice(0, 64) || 'join';
    const consent = body.consent === 'yes';
    if (!EMAIL_RE.test(email) || !consent) return redirect(res, '/join.html?error=1');

    const record = {
      date: new Date().toISOString(),
      email,
      source: src,
      consent: true,
      consentText: CONSENT_TEXT,
      confirmed: false,
    };
    const stamp = record.date.replace(/[:.]/g, '-');
    await put(`list/signups/${stamp}-${randomUUID()}.json`, JSON.stringify(record), {
      access: 'private',
      contentType: 'application/json',
      addRandomSuffix: false,
    });
    return redirect(res, '/join.html?joined=1');
  } catch (err) {
    console.error('join endpoint error:', err && err.message);
    return redirect(res, '/join.html?error=1');
  }
}
