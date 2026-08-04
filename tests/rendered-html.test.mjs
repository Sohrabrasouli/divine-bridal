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
  ["/", "A gown should feel like it was waiting for you."],
  ["/gowns", "Begin with how you want to feel."],
  ["/custom", "A personal gown begins with a real conversation."],
  ["/alterations", "The right fit begins with the right questions."],
  ["/maliah", "Design begins with paying attention."],
  ["/visit", "Know where to go. Understand what comes next."],
  ["/appointment", "A quiet first step."],
];

test("server-renders all seven public sample routes", async () => {
  for (const [path, expected] of routes) {
    const response = await render(path);
    assert.equal(response.status, 200, path);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i, path);
    const html = await response.text();
    assert.match(html, new RegExp(expected.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), path);
    assert.match(html, /Private design preview/i, path);
    assert.doesNotMatch(html, /codex-preview|Starter Project|Your site is taking shape/i, path);
  }
});

test("keeps appointment behavior honest and local", async () => {
  const page = await readFile(new URL("../app/components/AppointmentForm.tsx", import.meta.url), "utf8");
  assert.match(page, /No appointment request was sent/);
  assert.match(page, /No information leaves this page/);
  assert.match(page, /preventDefault\(\)/);
  assert.doesNotMatch(page, /fetch\(|XMLHttpRequest|localStorage|sessionStorage|mailto:|action=/i);
});

test("rejects unverified claims and fake social proof", async () => {
  const app = new URL("../app/", import.meta.url);
  const files = await collect(app);
  const source = (await Promise.all(files.filter((url) => /\.(tsx|css)$/.test(url.pathname)).map((url) => readFile(url, "utf8")))).join("\n");
  assert.doesNotMatch(source, /30 years|licensed fashion designer|award-winning|five-star service|testimonial|current inventory/i);
  assert.doesNotMatch(source, /\$\d|available appointment|guaranteed|same-day/i);
  assert.match(source, /owner confirmation/i);
});

test("ships the project image and removes the disposable starter", async () => {
  await access(new URL("../public/images/atelier-hero.png", import.meta.url));
  await access(new URL("../public/favicon.png", import.meta.url));
  await assert.rejects(access(new URL("../app/_sites-preview", import.meta.url)));
  const packageJson = await readFile(new URL("../package.json", import.meta.url), "utf8");
  assert.doesNotMatch(packageJson, /react-loading-skeleton|site-creator-vinext-starter/);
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
