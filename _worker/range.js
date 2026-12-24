// Serves the site's videos in parts, so the video slider can jump forwards and backwards.
// Static files on Workers always come back whole, so this script cuts out the part the browser asks for.

const SIZES = new Map(); // file fingerprint (etag) -> size in bytes, remembered while this copy of the script runs

async function measure(body) {
  const reader = body.getReader();
  let n = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) return n;
    n += value.byteLength;
  }
}

async function sizeOf(res) {
  const known = Number(res.headers.get("Content-Length"));
  if (known) return known;
  const tag = res.headers.get("ETag");
  if (tag && SIZES.has(tag)) return SIZES.get(tag);
  const n = await measure(res.body);
  if (tag) SIZES.set(tag, n);
  return n;
}

function slice(body, start, end, ctx) {
  const { readable, writable } = new FixedLengthStream(end - start + 1);
  const pump = (async () => {
    const reader = body.getReader();
    const writer = writable.getWriter();
    let pos = 0;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const from = pos;
        pos += value.byteLength;
        if (pos <= start) continue;
        const a = Math.max(start - from, 0);
        const b = Math.min(end + 1 - from, value.byteLength);
        if (b > a) await writer.write(value.subarray(a, b));
        if (pos > end) break;
      }
      await writer.close();
    } catch (e) {
      await writer.abort(e).catch(() => {});
    } finally {
      reader.cancel().catch(() => {});
    }
  })();
  ctx.waitUntil(pump);
  return readable;
}

import { handleEnquiry } from "./enquiry.js";
import { countClick } from "./store.js";

// Short links for the social bios, e.g. mayaandprime.com/ig. Each visit is counted, then sent to the homepage.
const SHORT = { "/ig": "instagram", "/tt": "tiktok", "/x": "x", "/fb": "facebook", "/yt": "youtube" };
// Link previews and crawlers are not people, so they are not counted.
const ROBOT = /bot|crawl|spider|preview|facebookexternalhit|embed|fetch|curl|wget|python|headless/i;

export default {
  async fetch(request, env, ctx) {
    const path = new URL(request.url).pathname;
    if (path === "/api/enquiry") return handleEnquiry(request, env);
    const short = SHORT[path.toLowerCase().replace(/\/$/, "")];
    if (short) {
      if (!ROBOT.test(request.headers.get("User-Agent") || "")) ctx.waitUntil(countClick(env, short).catch((e) => console.log("click count failed", e?.message)));
      return new Response(null, { status: 302, headers: { Location: "/", "Cache-Control": "no-store" } });
    }
    const res = await env.ASSETS.fetch(request);
    if (res.status !== 200 || (request.method !== "GET" && request.method !== "HEAD")) return res;

    const headers = new Headers(res.headers);
    headers.set("Accept-Ranges", "bytes");
    const range = request.headers.get("Range");
    const m = range && /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    if (!m || (m[1] === "" && m[2] === "") || request.headers.has("If-Range")) {
      return new Response(res.body, { status: 200, headers });
    }

    const size = await sizeOf(res);
    let start, end;
    if (m[1] === "") {
      start = Math.max(0, size - Number(m[2]));
      end = size - 1;
    } else {
      start = Number(m[1]);
      end = m[2] === "" ? size - 1 : Math.min(Number(m[2]), size - 1);
    }
    if (!size || start >= size || start > end) {
      if (!res.bodyUsed && res.body) res.body.cancel().catch(() => {});
      headers.delete("Content-Length");
      headers.set("Content-Range", `bytes */${size}`);
      return new Response(null, { status: 416, headers });
    }

    headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
    headers.set("Content-Length", String(end - start + 1));
    if (request.method === "HEAD") {
      if (!res.bodyUsed && res.body) res.body.cancel().catch(() => {});
      return new Response(null, { status: 206, headers });
    }

    // If measuring used up the first copy of the file, ask for it again.
    const body = res.bodyUsed ? (await env.ASSETS.fetch(new Request(request.url))).body : res.body;
    return new Response(slice(body, start, end, ctx), { status: 206, headers });
  },
};
