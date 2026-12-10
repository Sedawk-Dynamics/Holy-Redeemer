// Checks the working services the site links to (DBTS and Zoho).
//
//   npm run check:links
//     Every service URL in src/content.js and each Zoho monthly checkout must
//     respond. PDFs must still be PDFs.
//
//   npm run check:links -- https://theholyredeemer.org
//     Run this after switchover too. The service URLs must still answer from
//     their own systems, not from this site. Every rebuilt page, legacy
//     redirect and gallery video must also answer on the given host.
import { monthlyPlans, services } from "../src/content.js";
import { aliases, titles } from "../src/routes.js";
import reels from "../src/gallery.json" with { type: "json" };

const host = process.argv[2]?.replace(/\/+$/, "");
const marker = 'content="Holy Redeemer Foundation site"';
const results = [];

async function get(url) {
  const res = await fetch(url, {
    redirect: "follow",
    headers: { "user-agent": "Mozilla/5.0 (HRF link check)" },
    signal: AbortSignal.timeout(25000),
  });
  const type = res.headers.get("content-type") || "";
  const body = type.includes("html") ? await res.text() : "";
  if (!body) await res.body?.cancel();
  return { status: res.status, type, body, finalUrl: res.url };
}

async function check(label, url, test) {
  try {
    const r = await get(url);
    const problem = r.status >= 400 ? "HTTP " + r.status : test?.(r);
    results.push([problem ? "FAIL" : "ok", label, url, problem || r.status]);
  } catch (e) {
    results.push(["FAIL", label, url, e.cause?.code || e.name]);
  }
}

const notThisSite = (r) =>
  r.body.includes(marker) ? "answered by the new site, not the service" : "";
const isPdf = (r) => (r.type.includes("pdf") ? "" : "not a PDF: " + r.type);

const jobs = [];
for (const [name, url] of Object.entries(services)) {
  if (typeof url !== "string") continue;
  jobs.push(
    check("service: " + name, url, (r) =>
      url.endsWith(".pdf") ? isPdf(r) : notThisSite(r),
    ),
  );
}
for (const n of monthlyPlans)
  jobs.push(check("checkout: monthly ₹" + n, services.monthlyCheckout(n)));

if (host) {
  for (const route of Object.keys(titles))
    jobs.push(
      check("page: " + route, host + route, (r) =>
        r.body.includes(marker) ? "" : "not served by the new site",
      ),
    );
  for (const [route, target] of Object.entries(aliases)) {
    // Redirect pages are plain HTML; the escaped target must appear in them.
    // Some local servers only find them with a trailing slash.
    const escaped = target.replaceAll("&", "&amp;");
    const leads = (r) => r.body.includes(escaped) || r.finalUrl.startsWith(target);
    jobs.push(
      (async () => {
        const plain = await get(host + route).catch(() => null);
        const url = plain && leads(plain) ? host + route : host + route + "/";
        await check("redirect: " + route, url, (r) =>
          leads(r) ? "" : "does not lead to " + target,
        );
      })(),
    );
  }
  for (const file of reels.flatMap((r) => [r.video, r.poster]))
    jobs.push(
      check("gallery: " + file.split("/").pop(), host + file, (r) =>
        /^(video|image)\//.test(r.type) ? "" : "not a video or image: " + r.type,
      ),
    );
}

await Promise.all(jobs);
results.sort((a, b) => (a[0] === b[0] ? 0 : a[0] === "FAIL" ? -1 : 1));
for (const [state, label, url, note] of results)
  console.log(`${state.padEnd(4)}  ${label.padEnd(34)} ${note}  ${url}`);
const failed = results.filter((r) => r[0] === "FAIL").length;
console.log(`\n${results.length - failed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
