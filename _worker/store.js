// Saves every enquiry in the Cloudflare D1 database "enquiries", and serves the private
// page mayaandprime.com/enquiries (plus a spreadsheet download) that lists them.
// The page is locked by Cloudflare Access; this file also checks Access's signed token itself,
// so the list stays private even if the Access setting were ever switched off by mistake.

const SCHEMA = `CREATE TABLE IF NOT EXISTS enquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL,
  kind TEXT NOT NULL,
  name TEXT, email TEXT, company TEXT, country TEXT,
  interest TEXT, budget TEXT, timeline TEXT, found_us TEXT, website TEXT, industry TEXT, message TEXT,
  fields TEXT NOT NULL
)`;
let ready = false;
async function prepare(db) {
  if (ready) return;
  await db.prepare(SCHEMA).run();
  await db.prepare("CREATE INDEX IF NOT EXISTS enquiries_created ON enquiries(created_at)").run();
  ready = true;
}

const pick = (m, ...keys) => { for (const k of keys) if (m.has(k) && m.get(k) !== "(none)" && m.get(k) !== "Not said" && m.get(k) !== "Not given") return m.get(k); return ""; };

export async function saveEnquiry(env, kind, replyTo, rows) {
  if (!env.DB) return false;
  await prepare(env.DB);
  const m = new Map(rows);
  await env.DB.prepare(
    `INSERT INTO enquiries (created_at, kind, name, email, company, country, interest, budget, timeline, found_us, website, industry, message, fields)
     VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14)`,
  ).bind(
    new Date().toISOString(), kind,
    pick(m, "Name", "Full name"), replyTo, pick(m, "Company or brand"), pick(m, "Country"),
    pick(m, "Services", "Type of collaboration"), pick(m, "Budget", "Proposed budget"),
    pick(m, "When to start", "Campaign timeline"), pick(m, "Found us"), pick(m, "Website or social"),
    pick(m, "Industry"), pick(m, "Message", "Campaign details"), JSON.stringify(rows),
  ).run();
  return true;
}

/* ---------- who may open the private page ---------- */

const b64url = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(s.length / 4) * 4, "=")), (c) => c.charCodeAt(0));
let keys = null, keysAt = 0;
async function accessOk(request, env) {
  const host = new URL(request.url).hostname;
  if (host === "localhost" || host === "127.0.0.1") return true; // local drafts only
  const team = env.ACCESS_TEAM, aud = env.ACCESS_AUD;
  const token = request.headers.get("Cf-Access-Jwt-Assertion");
  if (!team || !aud || !token) return false;
  try {
    const [h, p, s] = token.split(".");
    const head = JSON.parse(new TextDecoder().decode(b64url(h)));
    const body = JSON.parse(new TextDecoder().decode(b64url(p)));
    if (!(Array.isArray(body.aud) ? body.aud : [body.aud]).includes(aud)) return false;
    if (body.iss !== `https://${team}`) return false;
    if (!(body.exp * 1000 > Date.now())) return false;
    if (!keys || Date.now() - keysAt > 3600e3) {
      keys = (await (await fetch(`https://${team}/cdn-cgi/access/certs`)).json()).keys; keysAt = Date.now();
    }
    const jwk = keys.find((k) => k.kid === head.kid);
    if (!jwk) return false;
    const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    return await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64url(s), new TextEncoder().encode(`${h}.${p}`));
  } catch { return false; }
}

/* ---------- the private page ---------- */

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const fmt = (iso) => {
  const p = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date(iso));
  const g = (t) => p.find((x) => x.type === t)?.value || "";
  return `${g("day")} ${g("month")} ${g("year")}, ${g("hour")}:${g("minute")}`;
};
const COLS = [
  ["created_at", "Date (GMT)"], ["kind", "Form"], ["name", "Name"], ["email", "Email"], ["company", "Company"],
  ["country", "Country"], ["interest", "Interested in"], ["budget", "Budget"], ["timeline", "Timeline"],
  ["found_us", "Found us"], ["website", "Website or social"], ["industry", "Industry"], ["message", "Message"],
];
const KIND = { services: "Services", partnership: "Partnership" };

function page(rows, total) {
  const svc = rows.filter((r) => r.kind === "services").length;
  const body = rows.map((r) => `<tr data-k="${esc(r.kind)}">
<td class="d" data-l="Date">${esc(fmt(r.created_at))}</td>
<td data-l="Form"><span class="tag ${r.kind === "partnership" ? "p" : "s"}">${esc(KIND[r.kind] || r.kind)}</span></td>
<td data-l="Name"><span><b>${esc(r.name)}</b>${r.company ? `<small>${esc(r.company)}</small>` : ""}</span></td>
<td data-l="Email"><a href="mailto:${esc(r.email)}">${esc(r.email)}</a></td>
<td data-l="Interested in">${esc(r.interest)}</td>
<td data-l="Budget">${esc(r.budget)}</td>
<td data-l="Country">${esc(r.country)}</td>
<td class="m" data-l="Message">${esc(r.message)}</td></tr>`).join("");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><meta name="color-scheme" content="dark"><meta name="theme-color" content="#0a0a0a"><title>Enquiries · Maya and Prime</title>
<style>
:root{color-scheme:dark;--bg:#0a0a0a;--card:#141414;--head:#1a1a1a;--line:#2a2a2a;--ink:#ededed;--soft:#8c8c8c;--label:#a3a3a3;--link:#6aa8ff}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.45 Arial,Helvetica,sans-serif}
header{background:var(--card);border-bottom:1px solid var(--line);color:#fff;padding:26px clamp(18px,4vw,48px)}
header h1{margin:0;font:700 24px/1.15 Arial,Helvetica,sans-serif}header p{margin:6px 0 0;color:var(--soft);font-size:14px}
.bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:18px clamp(18px,4vw,48px)}
.tabs{display:flex;gap:6px}.tabs button{border:1px solid var(--line);background:var(--card);color:var(--ink);padding:9px 16px;border-radius:999px;font:600 13px Arial;cursor:pointer;transition:background .2s,color .2s,border-color .2s}
.tabs button:hover{border-color:#3d3d3d;background:#1f1f1f}
.tabs button.on{background:var(--ink);border-color:var(--ink);color:#0a0a0a}
input[type=search]{flex:1;min-width:200px;border:1px solid var(--line);border-radius:12px;padding:10px 14px;font:14px Arial;background:var(--card);color:var(--ink)}
input[type=search]::placeholder{color:#6b6b6b}input[type=search]:focus{outline:none;border-color:#555}
.dl{margin-left:auto;background:#1f1f1f;color:var(--ink);border:1px solid #3d3d3d;border-radius:999px;padding:10px 18px;font:700 13px Arial;text-decoration:none;transition:background .2s}
.dl:hover{background:#2a2a2a}
.wrap{padding:0 clamp(18px,4vw,48px) 48px}
table{width:100%;border-collapse:separate;border-spacing:0;background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden}
th{background:var(--head);color:var(--label);text-align:left;font:700 12px Arial;letter-spacing:.04em;text-transform:uppercase;padding:12px 14px;border-bottom:1px solid var(--line);white-space:nowrap}
td{padding:12px 14px;border-bottom:1px solid var(--line);vertical-align:top}tr:last-child td{border-bottom:0}
tbody tr:hover td{background:#1a1a1a}
td.d{white-space:nowrap;color:var(--soft);font-size:13px}td small{display:block;color:var(--soft);font-size:13px}
td a{color:var(--link)}td.m{max-width:340px;color:#d4d4d4;white-space:pre-wrap}
.tag{display:inline-block;padding:3px 10px;border-radius:999px;font:700 12px Arial}.tag.s{background:#10261a;color:#6fcf97}.tag.p{background:#121f33;color:#7fb2ff}
.none{padding:40px;text-align:center;color:var(--soft);background:var(--card);border:1px dashed var(--line);border-radius:14px}
@media (max-width:760px){
 table,thead,tbody,tr,td{display:block}thead{display:none}table{border:0;background:none}
 tr{background:var(--card);border:1px solid var(--line);border-radius:14px;margin-bottom:12px;padding:6px 0}
 td{border:0;padding:6px 16px;display:grid;grid-template-columns:110px 1fr;gap:10px}td::before{content:attr(data-l);color:var(--label);font:700 12px Arial;padding-top:2px}
 tbody tr:hover td{background:none}
 td.m{max-width:none}.dl{margin-left:0}td>.tag{justify-self:start}
}
</style></head><body>
<header><h1>Website enquiries</h1><p>${total} saved · ${svc} services · ${total - svc} partnerships · newest first</p></header>
<div class="bar"><div class="tabs"><button class="on" data-f="">All</button><button data-f="services">Services</button><button data-f="partnership">Partnerships</button></div>
<input type="search" placeholder="Search name, email, company or message" aria-label="Search enquiries">
<a class="dl" href="/enquiries.csv">Download spreadsheet</a></div>
<div class="wrap">${rows.length ? `<table><thead><tr><th>Date (GMT)</th><th>Form</th><th>Name</th><th>Email</th><th>Interested in</th><th>Budget</th><th>Country</th><th>Message</th></tr></thead><tbody>${body}</tbody></table>` : `<div class="none">No enquiries saved yet. New ones appear here as soon as someone sends a form.</div>`}</div>
<script>
const rs=[...document.querySelectorAll("tbody tr")],q=document.querySelector("input"),bs=[...document.querySelectorAll(".tabs button")];let f="";
const run=()=>{const t=q.value.trim().toLowerCase();rs.forEach(r=>{r.hidden=(f&&r.dataset.k!==f)||(t&&!r.textContent.toLowerCase().includes(t))})};
bs.forEach(b=>b.onclick=()=>{bs.forEach(x=>x.classList.toggle("on",x===b));f=b.dataset.f;run()});q.oninput=run;
</script></body></html>`;
}

function csv(rows) {
  const cell = (v) => { const s = String(v ?? ""); return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  const head = COLS.map(([, l]) => l).join(",");
  const lines = rows.map((r) => COLS.map(([k]) => cell(k === "created_at" ? fmt(r[k]) : k === "kind" ? KIND[r[k]] || r[k] : r[k])).join(","));
  return "\uFEFF" + [head, ...lines].join("\r\n");
}

export async function handleEnquiriesPage(request, env, wantCsv) {
  const deny = new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
  if (!(await accessOk(request, env))) return deny;
  if (!env.DB) return new Response("The enquiries table is not connected.", { status: 503 });
  await prepare(env.DB);
  const { results } = await env.DB.prepare("SELECT * FROM enquiries ORDER BY created_at DESC, id DESC").all();
  const nostore = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow", "Referrer-Policy": "no-referrer" };
  if (wantCsv) {
    const day = new Date().toISOString().slice(0, 10);
    return new Response(csv(results), { headers: { ...nostore, "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="maya-and-prime-enquiries-${day}.csv"` } });
  }
  return new Response(page(results, results.length), { headers: { ...nostore, "Content-Type": "text/html; charset=utf-8" } });
}
