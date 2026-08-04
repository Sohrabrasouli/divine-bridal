import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${path}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

const routes = [
  ["/", "This moment</span><span>is yours."],
  ["/gowns/", "You do not need to know the name of every silhouette."],
  ["/custom/", "If the gown in your mind does not exist yet"],
  ["/alterations/", "Now let&#x27;s help it feel like yours."],
  ["/maliah/", "Welcome. I&#x27;m glad you&#x27;re here."],
  ["/visit/", "When you&#x27;re ready, we&#x27;ll be here."],
  ["/appointment/", "Tell us a little about your day."],
];

test("server-renders all seven bride-centered routes", async () => {
  for (const [path, expected] of routes) {
    const response = await render(path);
    assert.equal(response.status, 200, path);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i, path);
    const html = await response.text();
    assert.match(html, new RegExp(expected.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), path);
    assert.match(html, /Website review/i, path);
    assert.doesNotMatch(html, /codex-preview|Starter Project|Your site is taking shape/i, path);
  }
});

test("keeps appointment behavior honest and local", async () => {
  const page = await readFile(new URL("../app/components/AppointmentForm.tsx", import.meta.url), "utf8");
  assert.match(page, /does not send your information/i);
  assert.match(page, /remain in this browser only/i);
  assert.match(page, /preventDefault\(\)/);
  assert.doesNotMatch(page, /fetch\(|XMLHttpRequest|localStorage|sessionStorage|mailto:|action=/i);
});

test("rejects unverified claims and fake social proof", async () => {
  const app = new URL("../app/", import.meta.url);
  const files = await collect(app);
  const source = (await Promise.all(files.filter((url) => /\.(tsx|css)$/.test(url.pathname)).map((url) => readFile(url, "utf8")))).join("\n");
  assert.doesNotMatch(source, /30 years|licensed fashion designer|award-winning|five-star service|testimonial|current inventory/i);
  assert.doesNotMatch(source, /\$\d|available appointment|guaranteed|same-day/i);
  assert.match(source, /website review/i);
});

test("ships the project image and removes the disposable starter", async () => {
  await access(new URL("../public/images/atelier-hero.png", import.meta.url));
  await access(new URL("../public/images/atelier-lace-detail.jpg", import.meta.url));
  await access(new URL("../public/images/gown-collection.jpg", import.meta.url));
  await access(new URL("../public/favicon.png", import.meta.url));
  await access(new URL("../public/media/bridal-fitting-pexels-29659874.mp4", import.meta.url));
  await access(new URL("../public/media/bridal-fitting-poster.png", import.meta.url));
  await assert.rejects(access(new URL("../app/_sites-preview", import.meta.url)));
  const packageJson = await readFile(new URL("../package.json", import.meta.url), "utf8");
  assert.doesNotMatch(packageJson, /react-loading-skeleton|site-creator-vinext-starter/);
  assert.match(packageJson, /build:pages/);
});

test("makes the home experience cinematic, interactive, and honest", async () => {
  const home = await readFile(new URL("../app/components/CinematicHome.tsx", import.meta.url), "utf8");
  assert.match(home, /<video/);
  assert.match(home, /autoPlay/);
  assert.match(home, /muted/);
  assert.match(home, /playsInline/);
  assert.match(home, /Pause film/);
  assert.match(home, /prefers-reduced-motion/);
  assert.match(home, /role="tablist"/);
  assert.match(home, /I’m searching/);
  assert.match(home, /I’m imagining/);
  assert.match(home, /I need the fit to feel right/);
  assert.match(home, /For recent gowns and moments shared publicly/);
  assert.doesNotMatch(home, /our collection|our brides|our boutique photography/i);
});

async function collect(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const urls = [];
  for (const entry of entries) {
    const url = new URL(entry.name + (entry.isDirectory() ? "/" : ""), directory);
    if (entry.isDirectory()) urls.push(...await collect(url));
    else urls.push(url);
  }
  return urls;
}
