// Saves every enquiry in the Cloudflare D1 database "enquiries".
// View the rows in the Cloudflare dashboard: Storage & databases > D1 > enquiries > Studio.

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
