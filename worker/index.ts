/**
 * Worker entry point.
 *
 *  POST /api/enquiry   — validated enquiry → email via Resend
 *  GET  /api/health    — tells the form whether email delivery is configured
 *  *                   — served from the built site in ./dist
 *
 * Delivery, in order of preference:
 *   1. RESEND_API_KEY set  → sent through Resend from your own domain.
 *   2. no key              → relayed through FormSubmit to ENQUIRY_TO.
 *                            No account or key needed; the recipient confirms
 *                            the first message once, then all enquiries arrive.
 *
 * ENQUIRY_TO is a public inbox address, configured as a plain var in
 * wrangler.jsonc — not a secret.
 *
 * Optional secret:
 *   ENQUIRY_FROM    — verified Resend sender, e.g. "Academy <enquiries@yourdomain.in>"
 */

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  RESEND_API_KEY?: string;
  ENQUIRY_TO?: string;
  ENQUIRY_FROM?: string;
  /**
   * Web3Forms access key (free, no account: enter the inbox at web3forms.com
   * and the key arrives by email). Works on freecode.page without a domain,
   * because delivery is an HTTP call rather than a mailbox binding.
   */
  WEB3FORMS_KEY?: string;
  /**
   * Cloudflare Email Routing "send email" binding. Optional: add it in the
   * dashboard (Workers → Settings → Bindings → Send email) once the domain is
   * on Cloudflare and the inbox is a verified destination. Needs no API key.
   */
  EMAIL?: {
    send(options: {
      to: string;
      from: string;
      subject: string;
      html?: string;
      text?: string;
      replyTo?: string;
    }): Promise<unknown>;
  };
}

type Enquiry = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  interest?: unknown;
  message?: unknown;
  consent?: unknown;
  company?: unknown;
};

const LIMITS = {
  name: 120,
  email: 180,
  phone: 24,
  interest: 80,
  message: 3000,
};

const recent = new Map<string, number[]>();

function rateLimited(key: string, max = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const hits = (recent.get(key) ?? []).filter((t) => now - t < windowMs);
  hits.push(now);
  recent.set(key, hits);
  if (recent.size > 500) {
    for (const [k, v] of recent) {
      if (v.every((t) => now - t > windowMs)) recent.delete(k);
    }
  }
  return hits.length > max;
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

function str(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return json({
        ok: true,
        configured: Boolean(env.ENQUIRY_TO),
        mode: env.RESEND_API_KEY
          ? "resend"
          : env.EMAIL
            ? "email-routing"
            : env.WEB3FORMS_KEY
              ? "web3forms"
              : env.ENQUIRY_TO
                ? "relay"
                : "unconfigured",
      });
    }

    if (url.pathname === "/api/enquiry") {
      if (request.method !== "POST") {
        return json({ ok: false, error: "method_not_allowed" }, 405);
      }
      return handleEnquiry(request, env);
    }

    return env.ASSETS.fetch(request);
  },
};

async function handleEnquiry(request: Request, env: Env) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return json({ ok: false, error: "unsupported_media_type" }, 415);
  }

  let payload: Enquiry;
  try {
    payload = (await request.json()) as Enquiry;
  } catch {
    return json({ ok: false, error: "invalid_json" }, 400);
  }

  // Honeypot: a real visitor never fills this hidden field.
  if (str(payload.company, 80)) {
    return json({ ok: true, delivered: false });
  }

  const ip =
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";

  if (rateLimited(ip)) {
    return json({ ok: false, error: "too_many_requests" }, 429);
  }

  const name = str(payload.name, LIMITS.name);
  const email = str(payload.email, LIMITS.email);
  const phone = str(payload.phone, LIMITS.phone);
  const interest = str(payload.interest, LIMITS.interest);
  const message = str(payload.message, LIMITS.message);

  if (name.length < 2) return json({ ok: false, error: "name_required" }, 422);
  if (!isEmail(email)) return json({ ok: false, error: "email_invalid" }, 422);
  if (!interest) return json({ ok: false, error: "interest_required" }, 422);
  if (payload.consent !== true) return json({ ok: false, error: "consent_required" }, 422);

  if (!env.ENQUIRY_TO) {
    return json({ ok: false, error: "not_configured" }, 503);
  }

  const from = env.ENQUIRY_FROM || "Unique Education Academy <onboarding@resend.dev>";
  const subject = `New enquiry · ${interest} · ${name}`;
  const rows: Array<[string, string]> = [
    ["Name", name],
    ["Email", email],
    ["Phone", phone || "Not shared"],
    ["Interested in", interest],
  ];

  const html = `
  <div style="font-family:Georgia,serif;background:#f4efe6;padding:32px;color:#16130f">
    <div style="max-width:560px;margin:0 auto;background:#fbf8f2;border:1px solid #e2d8c8;padding:32px">
      <p style="font-family:Helvetica,Arial,sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#a8451f;margin:0 0 18px">
        New website enquiry
      </p>
      <h1 style="font-size:26px;font-weight:400;margin:0 0 22px;line-height:1.2">${escapeHtml(name)}</h1>
      <table style="width:100%;border-collapse:collapse;font-family:Helvetica,Arial,sans-serif;font-size:14px">
        ${rows
          .map(
            ([k, v]) => `<tr>
          <td style="padding:9px 0;border-bottom:1px solid #e6ddcd;color:#7c7367;width:130px">${k}</td>
          <td style="padding:9px 0;border-bottom:1px solid #e6ddcd">${escapeHtml(v)}</td>
        </tr>`,
          )
          .join("")}
      </table>
      ${
        message
          ? `<p style="margin:22px 0 6px;font-family:Helvetica,Arial,sans-serif;font-size:11px;letter-spacing:1.6px;text-transform:uppercase;color:#7c7367">Message</p>
      <p style="margin:0;white-space:pre-wrap;font-family:Helvetica,Arial,sans-serif;font-size:14px;line-height:1.7">${escapeHtml(message)}</p>`
          : ""
      }
      <p style="margin:26px 0 0;font-family:Helvetica,Arial,sans-serif;font-size:12px;color:#7c7367">
        Sent from the academy website. Reply to this email to reach ${escapeHtml(name)} directly.
      </p>
    </div>
  </div>`;

  const text = [
    "New website enquiry",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || "Not shared"}`,
    `Interested in: ${interest}`,
    "",
    message || "No additional message.",
  ].join("\n");

  if (env.RESEND_API_KEY) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${env.RESEND_API_KEY}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [env.ENQUIRY_TO],
        reply_to: email,
        subject,
        html,
        text,
      }),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      console.error("Resend failed", response.status, detail);
      return json({ ok: false, error: "delivery_failed" }, 502);
    }

    return json({ ok: true, delivered: true, mode: "resend" });
  }

  // Cloudflare Email Routing: keyless, and the most reliable option once the
  // domain is on Cloudflare and the inbox is a verified destination. Needs the
  // "send email" binding; falls through to the relay if it is absent or fails.
  if (env.EMAIL && env.ENQUIRY_TO) {
    const host = new URL(request.url).hostname;
    const sender =
      env.ENQUIRY_FROM ||
      (host.endsWith(".workers.dev") || host === "localhost" ? "" : `website@${host}`);

    if (sender) {
      try {
        await env.EMAIL.send({
          to: env.ENQUIRY_TO,
          from: sender,
          subject,
          html,
          text,
          replyTo: email,
        });
        return json({ ok: true, delivered: true, mode: "email-routing" });
      } catch (error) {
        console.error("Email Routing failed", error);
      }
    }
  }

  // Web3Forms: one HTTP POST, no account, no domain. The key is tied to the
  // academy inbox and only allows sending to it, so it is safe server-side.
  if (env.WEB3FORMS_KEY) {
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({
          access_key: env.WEB3FORMS_KEY,
          subject,
          from_name: "Unique Education Academy website",
          replyto: email,
          name,
          email,
          phone: phone || "Not shared",
          interest,
          message: message || "No additional message.",
          botcheck: false,
        }),
      });

      const result = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && result.success) {
        return json({ ok: true, delivered: true, mode: "web3forms" });
      }

      console.error("Web3Forms failed", response.status, result.message ?? "");
    } catch (error) {
      console.error("Web3Forms error", error);
    }
  }

  // Key-free relay. The first message triggers one confirmation email to
  // ENQUIRY_TO; after that, enquiries land directly in that inbox.
  const relay = await fetch(
    `https://formsubmit.co/ajax/${encodeURIComponent(env.ENQUIRY_TO)}`,
    {
      method: "POST",
      headers: {
        "content-type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify({
        _subject: subject,
        _template: "table",
        _captcha: "false",
        _replyto: email,
        Name: name,
        Email: email,
        Phone: phone || "Not shared",
        Interest: interest,
        Message: message || "No additional message.",
      }),
    },
  );

  if (!relay.ok) {
    const detail = await relay.text().catch(() => "");
    console.error("Relay failed", relay.status, detail);
    return json({ ok: false, error: "delivery_failed" }, 502);
  }

  return json({ ok: true, delivered: true, mode: "relay" });
}
