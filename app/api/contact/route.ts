import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export const runtime = "nodejs";

const DATA_DIR = path.join(process.cwd(), "data");
const STORE = path.join(DATA_DIR, "messages.json");

type Submission = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  ip?: string;
};

function isEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

async function saveToFile(entry: Submission) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  let list: Submission[] = [];
  try {
    list = JSON.parse(await fs.readFile(STORE, "utf8"));
  } catch {
    list = [];
  }
  list.push(entry);
  await fs.writeFile(STORE, JSON.stringify(list, null, 2), "utf8");
}

/**
 * Optional email delivery via Resend. Enabled automatically when
 * RESEND_API_KEY and CONTACT_TO are present in the environment.
 */
async function sendEmail(entry: Submission) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  const from = process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>";
  if (!key || !to) return { sent: false };

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      reply_to: entry.email,
      subject: `Portfolio · ${entry.subject}`,
      text: `From: ${entry.firstName} ${entry.lastName} <${entry.email}>\n\n${entry.message}`,
    }),
  });
  return { sent: res.ok };
}

export async function POST(req: Request) {
  let body: Record<string, string>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot — bots fill hidden fields.
  if (body._gotcha) {
    return NextResponse.json({ ok: true, message: "Thanks!" });
  }

  const firstName = (body.firstName || "").trim();
  const lastName = (body.lastName || "").trim();
  const email = (body.email || "").trim();
  const subject = (body.subject || "").trim();
  const message = (body.message || "").trim();

  if (!firstName || !email || !subject || !message) {
    return NextResponse.json(
      { error: "Please fill in name, email, subject and message." },
      { status: 400 }
    );
  }
  if (!isEmail(email)) {
    return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  }
  if (message.length > 5000) {
    return NextResponse.json({ error: "Message is too long." }, { status: 400 });
  }

  const entry: Submission = {
    id: crypto.randomUUID(),
    firstName,
    lastName,
    email,
    subject,
    message,
    createdAt: new Date().toISOString(),
    ip: req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || undefined,
  };

  // File storage is best-effort: on serverless hosts (e.g. Vercel) the
  // filesystem is read-only, so we log and fall back to email delivery.
  let stored = false;
  try {
    await saveToFile(entry);
    stored = true;
  } catch (err) {
    console.warn("contact: file store unavailable, relying on email:", err);
  }

  const { sent } = await sendEmail(entry).catch(() => ({ sent: false }));

  // If neither sink captured the message, tell the visitor to retry rather
  // than silently losing it.
  if (!stored && !sent) {
    console.error("contact: message not persisted and email not sent");
    return NextResponse.json(
      { error: "Could not send your message right now. Please email me directly." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Thanks! Your message has been received. I'll reply within a day.",
  });
}

/** Lightweight admin peek at stored messages (guarded by ADMIN_TOKEN). */
export async function GET(req: Request) {
  const token = process.env.ADMIN_TOKEN;
  const auth = req.headers.get("authorization");
  if (!token || auth !== `Bearer ${token}`) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  try {
    const list = JSON.parse(await fs.readFile(STORE, "utf8"));
    return NextResponse.json({ count: list.length, messages: list });
  } catch {
    return NextResponse.json({ count: 0, messages: [] });
  }
}
