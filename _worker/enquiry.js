// Receives the contact and partnership forms and emails them to Maya as a pink table.
// The site's browser code posts JSON to /api/enquiry; this file checks it, saves it in the enquiries table (store.js)
// and sends it with Cloudflare Email Service.
import { saveEnquiry } from "./store.js";

const TO = "hello.mayaandprime@gmail.com";
const FROM = "enquiries@mayaandprime.com";
const SITES = ["https://mayaandprime.com", "https://www.mayaandprime.com", "https://hi.mayaprime.workers.dev"];
const KINDS = {
  services: { title: "New services enquiry", page: "Contact page" },
  partnership: { title: "New brand partnership", page: "Partnerships page" },
};
const MAX_FIELD = 5000;
const MAX_BODY = 40000;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const line = (s, n) => String(s ?? "").replace(/[\r\n\t]+/g, " ").trim().slice(0, n);
const isEmail = (s) => /^[^@\s<>,;]+@[^@\s<>,;]+\.[^@\s<>,;]+$/.test(s) && s.length <= 254;
const reply = (status, ok, extra = {}) =>
  new Response(JSON.stringify({ ok, ...extra }), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

function when(d) {
  const p = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(d);
  const g = (t) => p.find((x) => x.type === t)?.value || "";
  return `${g("day")} ${g("month")} ${g("year")}, ${g("hour")}:${g("minute")} GMT`;
}

function html(kind, rows, firstName, stamp) {
  const k = KINDS[kind];
  const cells = rows
    .map(
      ([q, a], i) =>
        `<tr><td style="width:34%;padding:12px 24px;background:#111111;color:#a3a3a3;font-weight:bold;vertical-align:top;font-size:14px;line-height:1.45;${i ? "border-top:1px solid #222222;" : ""}">${esc(q)}</td>` +
        `<td style="padding:12px 24px;color:#ededed;vertical-align:top;font-size:14px;line-height:1.45;white-space:pre-wrap;word-break:break-word;${i ? "border-top:1px solid #222222;" : ""}">${esc(a)}</td></tr>`,
    )
    .join("");
  return `<!doctype html><html><head><meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark"></head><body style="margin:0;padding:0;background:#000000;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#000000;padding:28px 12px;font-family:Arial,Helvetica,sans-serif;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#000000;border:1px solid #222222;border-radius:10px;border-collapse:separate;overflow:hidden;">
<tr><td colspan="2" style="background:#141414;padding:18px 24px;border-radius:10px 10px 0 0;">
<div style="color:#ffffff;font-size:17px;font-weight:bold;">${esc(k.title)}</div>
<div style="color:#a3a3a3;font-size:13px;margin-top:4px;">${esc(k.page)} &middot; ${esc(stamp)}</div></td></tr>
${cells}
<tr><td colspan="2" style="padding:14px 24px;font-size:12px;color:#8c8c8c;background:#0c0c0c;border-top:1px solid #222222;border-radius:0 0 10px 10px;">Press Reply to answer ${esc(firstName)} directly.</td></tr>
</table></td></tr></table></body></html>`;
}

function text(kind, rows, firstName, stamp) {
  const k = KINDS[kind];
  return `${k.title}\n${k.page} · ${stamp}\n\n` + rows.map(([q, a]) => `${q}: ${a}`).join("\n") + `\n\nPress Reply to answer ${firstName} directly.`;
}

export async function handleEnquiry(request, env) {
  if (request.method !== "POST") return reply(405, false, { error: "method" });
  const origin = request.headers.get("Origin");
  if (origin && !SITES.includes(origin) && !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) return reply(403, false, { error: "origin" });
  if (!(request.headers.get("Content-Type") || "").includes("application/json")) return reply(415, false, { error: "type" });

  const raw = await request.text();
  if (raw.length > MAX_BODY) return reply(413, false, { error: "size" });
  let d;
  try { d = JSON.parse(raw); } catch { return reply(400, false, { error: "json" }); }

  // Quiet traps for bots: a hidden field people never fill, and a form sent faster than a person can type.
  if (d.hp || !(Number(d.t) >= 3000)) return reply(200, true);

  const kind = d.kind;
  if (!KINDS[kind]) return reply(400, false, { error: "kind" });
  const replyTo = line(d.replyTo, 254);
  if (!isEmail(replyTo)) return reply(400, false, { error: "email" });
  if (!Array.isArray(d.fields) || !d.fields.length || d.fields.length > 20) return reply(400, false, { error: "fields" });
  const rows = d.fields
    .filter((r) => Array.isArray(r) && r.length === 2)
    .map(([q, a]) => [line(q, 60), String(a ?? "").trim().slice(0, MAX_FIELD) || "(none)"])
    .filter(([q]) => q);
  if (!rows.length) return reply(400, false, { error: "fields" });

  const who = line(d.who, 80) || "Someone";
  const firstName = who.split(/[ ,]/)[0] || who;
  const subject = line(d.subject, 180) || `${KINDS[kind].title} from ${who}`;
  const stamp = when(new Date());

  let saved = false;
  try { saved = await saveEnquiry(env, kind, replyTo, rows); } catch (e) { console.log("enquiry save failed", e?.message); }

  try {
    const r = await env.EMAIL.send({
      from: { email: FROM, name: `${who} via Maya and Prime` },
      to: TO,
      replyTo: { email: replyTo, name: who },
      subject,
      html: html(kind, rows, firstName, stamp),
      text: text(kind, rows, firstName, stamp),
    });
    return reply(200, true, { id: r?.messageId, saved });
  } catch (e) {
    console.log("enquiry email failed", e?.code, e?.message);
    // The enquiry is still safe in the table, so the visitor is told it arrived.
    return saved ? reply(200, true, { saved, emailed: false }) : reply(502, false, { error: "send" });
  }
}
