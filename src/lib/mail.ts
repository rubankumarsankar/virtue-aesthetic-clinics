import "server-only";
import { createTransport, type Transporter } from "nodemailer";
import { clinic } from "@/data/site";

const loopback = new Set(["localhost", "127.0.0.1", "::1"]);

/**
 * Outgoing email over SMTP. The login comes from environment variables only (like the database), so it never
 * sits in the database or the admin panel. Hostinger email: SMTP_HOST=smtp.hostinger.com, SMTP_PORT=465.
 */
type SmtpConfig = { host: string; port: number; user: string; password: string; from: string };

function readSmtp(): SmtpConfig | null {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const password = process.env.SMTP_PASSWORD ?? "";
  if (!host || !user || !password) return null;
  return {
    host,
    port: Number(process.env.SMTP_PORT ?? 465),
    user,
    password,
    from: process.env.SMTP_FROM?.trim() || `"${clinic.name}" <${user}>`,
  };
}

/** Whether email can be sent, and the sender shown in the admin panel. No secrets. */
export function mailStatus(): { configured: false } | { configured: true; from: string; host: string } {
  const cfg = readSmtp();
  return cfg ? { configured: true, from: cfg.from, host: cfg.host } : { configured: false };
}

const globalForMail: typeof globalThis & { __vacMail?: { key: string; transport: Transporter } } = globalThis;

function transport(cfg: SmtpConfig): Transporter {
  const key = `${cfg.host}:${cfg.port}:${cfg.user}:${cfg.password}`;
  if (globalForMail.__vacMail?.key !== key) {
    globalForMail.__vacMail = {
      key,
      transport: createTransport({
        host: cfg.host,
        port: cfg.port,
        secure: cfg.port === 465, // 465: TLS from the start; 587: plain, then upgraded with STARTTLS
        // Never send the password unencrypted, except to a mail server on this same machine.
        requireTLS: cfg.port !== 465 && !loopback.has(cfg.host.toLowerCase()),
        auth: { user: cfg.user, pass: cfg.password },
        connectionTimeout: 15_000,
        greetingTimeout: 10_000,
        socketTimeout: 20_000,
      }),
    };
  }
  return globalForMail.__vacMail.transport;
}

export type OutgoingMail = {
  to: string[];
  cc?: string[];
  bcc?: string[];
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
};

export class MailNotConfiguredError extends Error {
  constructor() {
    super("Email is not set up: add SMTP_HOST, SMTP_PORT, SMTP_USER and SMTP_PASSWORD to the environment variables");
  }
}

export async function sendMail(mail: OutgoingMail): Promise<void> {
  const cfg = readSmtp();
  if (!cfg) throw new MailNotConfiguredError();
  await transport(cfg).sendMail({
    from: cfg.from,
    to: mail.to,
    cc: mail.cc?.length ? mail.cc : undefined,
    bcc: mail.bcc?.length ? mail.bcc : undefined,
    replyTo: mail.replyTo,
    // A subject is one line: drop any line breaks a visitor typed into their name.
    subject: mail.subject.replace(/[\r\n]+/g, " "),
    html: mail.html,
    text: mail.text,
  });
}

/** A short reason for the admin panel and the logs. Never includes addresses or enquiry details. */
export function mailErrorReason(error: unknown): string {
  if (error instanceof MailNotConfiguredError) return error.message;
  const { code, responseCode } = (error ?? {}) as { code?: string; responseCode?: number };
  if (code === "EAUTH") return "The mail server refused the login. Check SMTP_USER and SMTP_PASSWORD.";
  if (code === "ETIMEDOUT" || code === "ECONNECTION" || code === "ESOCKET" || code === "EDNS" || code === "ECONNREFUSED") {
    return "Could not reach the mail server. Check SMTP_HOST and SMTP_PORT.";
  }
  if (code === "EENVELOPE") return "The mail server rejected a recipient address.";
  return `The mail server returned an error${responseCode ? ` (${responseCode})` : code ? ` (${code})` : ""}.`;
}
