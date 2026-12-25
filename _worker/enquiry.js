// Receives the contact, AI Solutions and Start your project forms and emails them to Maya as a black table.
// The site's browser code posts JSON to /api/enquiry; this file checks it, saves it in the enquiries table (store.js)
// and sends it with Cloudflare Email Service.
import { saveEnquiry } from "./store.js";

const TO = "hello.mayaandprime@gmail.com";
const FROM = "enquiries@mayaandprime.com";
const SITES = ["https://mayaandprime.com", "https://www.mayaandprime.com", "https://hi.mayaprime.workers.dev"];
const KINDS = {
  services: { title: "New services enquiry", page: "Contact page", action: "contact" },
  ai: { title: "New AI Solutions enquiry", page: "AI Solutions page", action: "aisolutions" },
  project: { title: "New project enquiry", page: "Start your project page (from the calculator)", action: "project" },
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

// Cloudflare Turnstile: the browser gets a one-time pass from Cloudflare, and it is checked here before anything is saved or sent.
// No pass, a used pass, a pass made for another form or another website: the enquiry is refused.
async function isHuman(env, token, action, ip) {
  const hosts = new Set(String(env.TURNSTILE_HOSTNAMES || "").split(",").map((h) => h.trim()).filter(Boolean));
  if (!env.TURNSTILE_SECRET || !hosts.size || typeof token !== "string" || !token || token.length > 2048) return false;
  try {
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      signal: AbortSignal.timeout(10000),
      body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: token, ...(ip ? { remoteip: ip } : {}) }),
    });
    if (!r.ok) return false;
    const v = await r.json();
    // Cloudflare's test keys send no form name back; that is allowed only on a local test copy, never on the live site.
    const test = env.TURNSTILE_ALLOW_TEST === "1" && v.metadata?.result_with_testing_key === true;
    return v.success === true && (v.action === action || test) && hosts.has(v.hostname);
  } catch {
    return false;
  }
}

// Hot lead: a budget of $10,000 or more, or $3,000 or more with a start this week.
// Project enquiries: the estimate counts as the budget, and fast track or a delivery date within 7 days counts as a start this week.
const SOON = /^(immediately|within a week|as soon as possible)$/i;
function hotness(rows, d = {}) {
  const m = new Map(rows);
  const budget = m.get("Budget") || m.get("Proposed budget") || m.get("Estimated total") || "";
  const due = /^\d{4}-\d{2}-\d{2}$/.test(d.due || "") ? (Date.parse(d.due) - Date.now()) / 864e5 : Infinity;
  const start = d.fast === true ? "Immediately" : due <= 7 ? "Within a week" : m.get("When to start") || m.get("Campaign timeline") || "";
  const low = /^under/i.test(budget) ? 0 : Number((/\$([\d,]+)/.exec(budget) || [, "0"])[1].replace(/,/g, ""));
  if (low >= 10000) return `Budget ${budget}`;
  if (low >= 3000 && SOON.test(start.trim())) return `Budget ${budget}, start ${start.toLowerCase()}`;
  return "";
}

// The email is black. The Gmail app on iPhone flips email colours in dark mode, which would turn it white,
// so backgrounds are also painted as images (never flipped) and text sits in two thin layers that flip it back to light.
// The layers only switch on inside Gmail ("u + .body"); every other mail app shows the plain colours.
const bg = (c) => `background-color:${c};background-image:linear-gradient(${c},${c});`;
const keep = (s) => `<div class="gmail-screen"><div class="gmail-difference">${s}</div></div>`;
const rule = `<tr><td colspan="2" height="1" style="height:1px;font-size:0;line-height:0;${bg("#222222")}">&nbsp;</td></tr>`;

// Project enquiries: a ready-written payment email to the client, opened by the "Send payment link" button.
// Maya reviews the brief, presses the button, pastes the payment link where it says so, and presses Send in Gmail.
const PAY_HERE = "PASTE THE PAYMENT LINK HERE";
function payDraft(rows, firstName, replyTo) {
  const m = new Map(rows), get = (k) => (m.has(k) && !/^(not given|\(none\)|no)$/i.test(m.get(k)) ? m.get(k) : "");
  const ref = get("Project reference");
  const lines = [
    ["Project reference", ref], ["Plan", get("Plan type")], ["AI videos", get("AI videos")], ["AI images", get("AI images")], ["Aspect ratio", get("Aspect ratio")],
    ["Fast track", /^yes/i.test(get("Fast track")) ? "Yes" : ""], ["Total", get("Estimated total")],
  ].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
  const subject = `Your Maya & Prime project: payment details${ref ? ` (${ref})` : ""}`;
  const body = `Hi ${firstName},

Thank you for your patience. We have reviewed your brief, and we are ready to start your project.

${lines.join("\n")}

Payment link: ${PAY_HERE}

Once your payment is complete, we will begin production and keep you updated by email. If you have any questions, simply reply to this email.

Warm regards,
Maya
Maya & Prime`;
  const q = `su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return {
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&authuser=${encodeURIComponent(TO)}&to=${encodeURIComponent(replyTo)}&${q}`,
    mailto: `mailto:${encodeURIComponent(replyTo)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  };
}

function html(kind, rows, firstName, stamp, hot, pay) {
  const k = KINDS[kind];
  const cells = rows
    .map(
      ([q, a], i) =>
        (i ? rule : "") +
        `<tr><td style="width:34%;padding:12px 24px;${bg("#111111")}color:#a3a3a3;font-weight:bold;vertical-align:top;font-size:14px;line-height:1.45;">${keep(esc(q))}</td>` +
        `<td style="padding:12px 24px;${bg("#000000")}color:#ededed;vertical-align:top;font-size:14px;line-height:1.45;white-space:pre-wrap;word-break:break-word;">${keep(esc(a))}</td></tr>`,
    )
    .join("");
  return `<!doctype html><html><head><meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark">
<style>
u + .body .gmail-screen { background:#000; mix-blend-mode:screen; }
u + .body .gmail-difference { background:#000; mix-blend-mode:difference; }
</style></head><body class="body" style="margin:0;padding:0;${bg("#000000")}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="${bg("#000000")}padding:28px 12px;font-family:Arial,Helvetica,sans-serif;">
<tr><td align="center" style="${bg("#000000")}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;border-collapse:separate;border-radius:10px;${bg("#222222")}padding:1px;">
<tr><td style="border-radius:9px;overflow:hidden;${bg("#000000")}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;${bg("#000000")}">
<tr><td colspan="2" style="${bg("#141414")}padding:18px 24px;border-radius:9px 9px 0 0;">
${keep(`<div style="color:#ffffff;font-size:17px;font-weight:bold;">${esc(k.title)}</div>`)}
${keep(`<div style="color:#a3a3a3;font-size:13px;margin-top:4px;">${esc(k.page)} &middot; ${esc(stamp)}</div>`)}</td></tr>
${pay ? rule + `<tr><td colspan="2" style="${bg("#000000")}padding:18px 24px;">${keep(`<div style="color:#ededed;font-size:14px;line-height:1.5;margin-bottom:12px;">When you have reviewed the brief, send the payment link. The email to ${esc(firstName)} is already written: paste the link where it says <b>${PAY_HERE}</b>, check the total, then press Send.</div>`)}<a href="${esc(pay.gmail)}" style="display:inline-block;${bg("#ffffff")}color:#000000;text-decoration:none;font-weight:bold;font-size:14px;padding:12px 22px;border-radius:999px;">Send payment link in Gmail</a>&nbsp;&nbsp;<a href="${esc(pay.mailto)}" style="display:inline-block;color:#a3a3a3;font-size:13px;padding:12px 6px;">Use another mail app</a></td></tr>` : ""}
${hot ? rule + `<tr><td colspan="2" style="${bg("#1c1200")}border-left:4px solid #ff9f1a;padding:12px 20px;font-size:14px;line-height:1.45;">${keep(`<span style="color:#ffb547;font-weight:bold;letter-spacing:.06em;">HOT LEAD</span><span style="color:#ededed;"> &middot; ${esc(hot)}. Reply first.</span>`)}</td></tr>` : ""}
${rule}${cells}${rule}
<tr><td colspan="2" style="padding:14px 24px;font-size:12px;color:#8c8c8c;${bg("#0c0c0c")}border-radius:0 0 9px 9px;">${keep(`Press Reply to answer ${esc(firstName)} directly.`)}</td></tr>
</table></td></tr></table></td></tr></table></body></html>`;
}

function text(kind, rows, firstName, stamp, hot, pay) {
  const k = KINDS[kind];
  return `${k.title}\n${k.page} · ${stamp}\n` + (hot ? `HOT LEAD · ${hot}. Reply first.\n` : "") + `\n` + rows.map(([q, a]) => `${q}: ${a}`).join("\n") + `\n\nPress Reply to answer ${firstName} directly.` + (pay ? `\n\nSend the payment link (email already written, paste the link in):\n${pay.gmail}` : "");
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
  if (!(await isHuman(env, d.ts, KINDS[kind].action, request.headers.get("CF-Connecting-IP")))) return reply(403, false, { error: "human" });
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
  // Project enquiries get a reference number and the date they were sent, at the top of the email and in the saved row.
  const stamp = when(new Date());
  let ref = "";
  if (kind === "project") {
    const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", b = crypto.getRandomValues(new Uint8Array(4));
    ref = "MP-" + new Date().toISOString().slice(2, 10).replace(/-/g, "") + "-" + [...b].map((x) => A[x % A.length]).join("");
    rows.unshift(["Project reference", ref], ["Submitted", stamp]);
  }
  const hot = hotness(rows, d);
  const pay = kind === "project" ? payDraft(rows, firstName, replyTo) : null;
  const subject = (hot ? "[HOT] " : "") + (line(d.subject, 180) || `${KINDS[kind].title} from ${who}`) + (ref ? ` [${ref}]` : "");

  let saved = false;
  try { saved = await saveEnquiry(env, kind, replyTo, rows, hot ? "hot" : "normal"); } catch (e) { console.log("enquiry save failed", e?.message); }

  try {
    const r = await env.EMAIL.send({
      from: { email: FROM, name: `${who} via Maya and Prime` },
      to: TO,
      replyTo: { email: replyTo, name: who },
      subject,
      html: html(kind, rows, firstName, stamp, hot, pay),
      text: text(kind, rows, firstName, stamp, hot, pay),
    });
    return reply(200, true, { id: r?.messageId, saved, ...(ref ? { ref } : {}) });
  } catch (e) {
    console.log("enquiry email failed", e?.code, e?.message);
    // The enquiry is still safe in the table, so the visitor is told it arrived.
    return saved ? reply(200, true, { saved, emailed: false, ...(ref ? { ref } : {}) }) : reply(502, false, { error: "send" });
  }
}
