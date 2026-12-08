// Tells the IndexNow search engines (Bing, Yandex, Seznam, Naver, Yep) which
// pages changed, so they recrawl them instead of waiting for the sitemap.
// .github/workflows/indexnow.yml runs it after every production deploy.
//
//   node scripts/indexnow.mjs --from <commit> --to <commit>
//       the pages that commits after <from> up to <to> added, changed or removed
//   node scripts/indexnow.mjs --all
//       every URL in the live sitemap
//   node scripts/indexnow.mjs <url> [<url> ...]
//       the URLs given
//
// Add --dry-run to list the URLs without submitting anything.
//
// The key is public/<key>.txt, a file whose content is its own name. The
// search engines fetch it to check that a submission comes from this site.

import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const HOST = "colon-polyps.com";
const SITE = `https://${HOST}`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const ROOT = fileURLToPath(new URL("..", import.meta.url));
const BATCH = 10000; // most URLs IndexNow takes in one request
const LIVE_TIMEOUT_MS = 5 * 60 * 1000;

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const optionValue = (flag) => {
  const i = args.indexOf(flag);
  return i === -1 ? undefined : args[i + 1];
};

function git(...gitArgs) {
  return execFileSync("git", gitArgs, {
    cwd: ROOT,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
    stdio: ["ignore", "pipe", "pipe"],
  });
}

function findKey() {
  const dir = join(ROOT, "public");
  const keys = readdirSync(dir)
    .filter((name) => /^[a-zA-Z0-9-]{8,128}\.txt$/.test(name))
    .map((name) => name.slice(0, -".txt".length))
    .filter((key) => readFileSync(join(dir, `${key}.txt`), "utf8").trim() === key);
  if (keys.length !== 1) {
    throw new Error(`Expected one IndexNow key file in public/, found ${keys.length}.`);
  }
  return keys[0];
}

// True when the file exists at `ref` and is not a draft (drafts get no page).
function isPublished(ref, path) {
  let text;
  try {
    text = git("show", `${ref}:${path}`);
  } catch {
    return false;
  }
  const frontmatter = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return !(frontmatter && /^draft:\s*true\s*$/m.test(frontmatter[1]));
}

// Maps the files a push touched to the page URLs whose content changed.
// Template and styling changes (components, CSS) are left out: they change
// every page a little, and the engines pick that up on their normal crawl.
function changedUrls(from, to) {
  const urls = new Set();
  const expectLive = new Set();
  const add = (url, live) => {
    urls.add(url);
    if (live) expectLive.add(url);
  };
  const hubSlugs = git("ls-tree", "-d", "--name-only", to, "content/")
    .split("\n")
    .filter(Boolean)
    .map((path) => path.replace(/^content\//, ""));

  // An article counts when it had a page before the push or has one after.
  // Its hub lists it and the home page shows recent articles and every cited
  // source, so both change with it.
  const article = (path) => {
    const match = path.match(/^content\/([^/]+)\/([^/]+)\.mdx$/);
    if (!match) return false;
    const [, hub, slug] = match;
    const before = isPublished(from, path);
    const after = isPublished(to, path);
    if (before || after) {
      add(`${SITE}/${hub}/${slug}`, after);
      // A hub that was renamed away redirects, so it is not expected to be live.
      add(`${SITE}/${hub}`, hubSlugs.includes(hub));
      add(`${SITE}/`, true);
    }
    return true;
  };

  const diff = git("diff", "--name-status", "-M", from, to, "--", "content", "src/app", "src/lib/hubs.ts");
  for (const line of diff.split("\n").filter(Boolean)) {
    const [status, ...paths] = line.split("\t");
    for (const path of new Set(paths)) {
      if (article(path)) continue;
      if (path === "src/app/page.tsx") {
        add(`${SITE}/`, true);
      } else if (path === "src/lib/hubs.ts") {
        // Hub titles, intros and "Start here" lists; the home page links the hubs.
        add(`${SITE}/`, true);
        for (const hub of hubSlugs) add(`${SITE}/${hub}`, true);
      } else {
        const legal = path.match(/^src\/app\/\(legal\)\/([^/]+)\//);
        if (legal) add(`${SITE}/${legal[1]}`, !status.startsWith("D"));
      }
    }
  }
  return { urls: [...urls].sort(), expectLive: [...expectLive] };
}

async function sitemapUrls() {
  const res = await fetch(`${SITE}/sitemap.xml`);
  if (!res.ok) throw new Error(`Could not read the sitemap: HTTP ${res.status}.`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim().replace(/&amp;/g, "&"));
}

async function checkKeyFile(key) {
  const url = `${SITE}/${key}.txt`;
  const res = await fetch(url, { cache: "no-store" });
  const body = res.ok ? (await res.text()).trim() : "";
  if (body !== key) {
    throw new Error(`The key file ${url} is not live yet (HTTP ${res.status}). Deploy it first.`);
  }
}

// New pages must be live before the engines come to crawl them.
async function waitUntilLive(urls) {
  let pending = urls;
  const deadline = Date.now() + LIVE_TIMEOUT_MS;
  while (pending.length) {
    const results = await Promise.all(
      pending.map(async (url) => {
        const res = await fetch(url, { redirect: "manual", cache: "no-store" });
        return res.status === 200 ? null : url;
      }),
    );
    pending = results.filter(Boolean);
    if (!pending.length) return;
    if (Date.now() > deadline) {
      throw new Error(`These pages still do not answer 200:\n  ${pending.join("\n  ")}`);
    }
    await new Promise((resolve) => setTimeout(resolve, 15000));
  }
}

async function submit(key, urlList) {
  for (let i = 0; i < urlList.length; i += BATCH) {
    const batch = urlList.slice(i, i + BATCH);
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: HOST, key, keyLocation: `${SITE}/${key}.txt`, urlList: batch }),
    });
    if (res.status !== 200 && res.status !== 202) {
      const detail = (await res.text()).slice(0, 500);
      throw new Error(`IndexNow answered HTTP ${res.status} ${res.statusText}. ${detail}`);
    }
    // 202 means accepted while the engines check the key file for the first time.
    console.log(`IndexNow accepted ${batch.length} URL(s) (HTTP ${res.status}).`);
  }
}

async function main() {
  const key = findKey();
  let from = optionValue("--from");
  const to = optionValue("--to");
  let urls;
  let expectLive = [];

  if (args.includes("--all")) {
    urls = await sitemapUrls();
  } else if (from || to) {
    if (!from || !to) throw new Error("--from and --to go together.");
    // A push that creates the branch has no previous commit.
    if (/^0+$/.test(from)) from = `${to}~1`;
    ({ urls, expectLive } = changedUrls(from, to));
  } else {
    urls = args.filter((arg) => /^https?:\/\//.test(arg));
    if (!urls.length) {
      throw new Error("Give --from and --to, --all, or one or more URLs. See the top of this file.");
    }
  }

  const foreign = urls.filter((url) => new URL(url).host !== HOST);
  if (foreign.length) throw new Error(`Not on ${HOST}:\n  ${foreign.join("\n  ")}`);

  if (!urls.length) {
    console.log("No page content changed, so there is nothing to submit.");
    return;
  }
  console.log(`${urls.length} URL(s):\n  ${urls.join("\n  ")}`);
  if (dryRun) {
    console.log("Dry run: nothing submitted.");
    return;
  }

  await checkKeyFile(key);
  await waitUntilLive(expectLive);
  await submit(key, urls);
}

main().catch((err) => {
  console.error(err.message);
  process.exitCode = 1;
});
