// Saves every enquiry in the Cloudflare D1 database "enquiries", and keeps one row per email address in "contacts".
// View the rows in the Cloudflare dashboard: Storage & databases > D1 > enquiries > Studio.

const SCHEMA = `CREATE TABLE IF NOT EXISTS enquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL,
  kind TEXT NOT NULL,
  name TEXT, email TEXT, company TEXT, country TEXT,
  interest TEXT, budget TEXT, timeline TEXT, found_us TEXT, website TEXT, industry TEXT, message TEXT,
  fields TEXT NOT NULL,
  priority TEXT
)`;
// One row per email address, updated with every enquiry that person sends. Use this one for n8n and bulk emails.
const CONTACTS = `CREATE TABLE IF NOT EXISTS contacts (
  email TEXT PRIMARY KEY,
  name TEXT, company TEXT, asked_about TEXT,
  services_count INTEGER NOT NULL DEFAULT 0, ai_count INTEGER NOT NULL DEFAULT 0,
  latest_services TEXT, latest_ai TEXT, hot TEXT NOT NULL DEFAULT 'no',
  first_seen TEXT NOT NULL, last_seen TEXT NOT NULL
)`;
// Adds or updates one person. Old answers are kept unless the new enquiry has something to replace them with.
export const UPSERT_CONTACT = `INSERT INTO contacts (email, name, company, asked_about, services_count, ai_count, latest_services, latest_ai, hot, first_seen, last_seen)
VALUES (lower(?1), ?2, ?3, CASE WHEN ?4 > 0 THEN 'Services' ELSE 'AI Solutions' END, ?4, ?5, ?6, ?7, ?8, ?9, ?9)
ON CONFLICT (email) DO UPDATE SET
  name = COALESCE(NULLIF(excluded.name, ''), name),
  company = COALESCE(NULLIF(excluded.company, ''), company),
  services_count = services_count + excluded.services_count,
  ai_count = ai_count + excluded.ai_count,
  asked_about = CASE
    WHEN services_count + excluded.services_count > 0 AND ai_count + excluded.ai_count > 0 THEN 'Services, AI Solutions'
    WHEN services_count + excluded.services_count > 0 THEN 'Services' ELSE 'AI Solutions' END,
  latest_services = COALESCE(NULLIF(excluded.latest_services, ''), latest_services),
  latest_ai = COALESCE(NULLIF(excluded.latest_ai, ''), latest_ai),
  hot = CASE WHEN excluded.hot = 'yes' OR hot = 'yes' THEN 'yes' ELSE 'no' END,
  last_seen = excluded.last_seen`;
export const contactArgs = (kind, email, name, company, interest, budget, priority, at) => {
  const summary = [interest, budget].filter(Boolean).join(" · ");
  const svc = kind !== "ai"; // contact form and Start your project = Services, AI Solutions form = AI Solutions
  return [email, name || "", company || "", svc ? 1 : 0, svc ? 0 : 1, svc ? summary : "", svc ? "" : summary, priority === "hot" ? "yes" : "no", at];
};

// One row per source per day: how many homepage visits came from Instagram, TikTok, X, Facebook, YouTube, Google, other sites or direct.
const VISITS = `CREATE TABLE IF NOT EXISTS visits (
  day TEXT NOT NULL, source TEXT NOT NULL, visits INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, source)
)`;
let ready = false;
async function prepare(db) {
  if (ready) return;
  await db.prepare(SCHEMA).run();
  await db.prepare("CREATE INDEX IF NOT EXISTS enquiries_created ON enquiries(created_at)").run();
  await db.prepare(VISITS).run();
  await db.prepare(CONTACTS).run();
  ready = true;
}

const pick = (m, ...keys) => { for (const k of keys) if (m.has(k) && m.get(k) !== "(none)" && m.get(k) !== "Not said" && m.get(k) !== "Not given") return m.get(k); return ""; };

export async function saveEnquiry(env, kind, replyTo, rows, priority) {
  if (!env.DB) return false;
  await prepare(env.DB);
  const m = new Map(rows);
  const at = new Date().toISOString();
  const name = pick(m, "Name", "Full name"), company = pick(m, "Company or brand", "Business name");
  const interest = pick(m, "Services", "Type of collaboration", "Help with"), budget = pick(m, "Budget", "Proposed budget", "Estimated total");
  const enquiry = env.DB.prepare(
    `INSERT INTO enquiries (created_at, kind, name, email, company, country, interest, budget, timeline, found_us, website, industry, message, fields, priority)
     VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15)`,
  ).bind(
    at, kind,
    name, replyTo, company, pick(m, "Country"),
    interest, budget,
    pick(m, "When to start", "Campaign timeline", "Preferred delivery date"), pick(m, "Found us"), pick(m, "Website or social"),
    pick(m, "Industry", "Business stage"), pick(m, "Message", "Campaign details", "Biggest challenge", "Project description"), JSON.stringify(rows), priority || "normal",
  );
  const contact = env.DB.prepare(UPSERT_CONTACT).bind(...contactArgs(kind, replyTo, name, company, interest, budget, priority, at));
  await env.DB.batch([enquiry, contact]); // both are saved together, or neither
  return true;
}

export async function countVisit(env, source) {
  if (!env.DB) return;
  await prepare(env.DB);
  await env.DB.prepare(
    "INSERT INTO visits (day, source, visits) VALUES (?1, ?2, 1) ON CONFLICT (day, source) DO UPDATE SET visits = visits + 1",
  ).bind(new Date().toISOString().slice(0, 10), source).run();
}
