import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";
import { after, before, test } from "node:test";

const require = createRequire(import.meta.url);
let server;
let baseUrl;

before(async () => {
  server = spawn(
    process.execPath,
    [
      require.resolve("next/dist/bin/next"),
      "start",
      "-H",
      "127.0.0.1",
      "-p",
      "0",
    ],
    { stdio: ["ignore", "pipe", "pipe"] },
  );

  baseUrl = await new Promise((resolve, reject) => {
    let output = "";
    const timer = setTimeout(() => {
      reject(new Error(`Next.js did not start within 30 seconds.\n${output}`));
    }, 30_000);

    server.stdout.on("data", (chunk) => {
      output += chunk;
      const url = output.match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];
      if (url && output.includes("Ready in")) {
        clearTimeout(timer);
        resolve(url);
      }
    });
    server.stderr.on("data", (chunk) => {
      output += chunk;
    });
    server.once("error", (error) => {
      clearTimeout(timer);
      reject(error);
    });
    server.once("close", (code) => {
      clearTimeout(timer);
      reject(
        new Error(
          `Next.js exited with code ${code}. Smoke tests require a production build.\n${output}`,
        ),
      );
    });
  });
});

after(async () => {
  if (server?.pid && server.exitCode === null && server.signalCode === null) {
    const exited = once(server, "exit");
    server.kill();
    await exited;
  }
});

function request(path, options) {
  return fetch(new URL(path, baseUrl), {
    redirect: "manual",
    signal: AbortSignal.timeout(10_000),
    ...options,
  });
}

test("redirects the homepage to the preferred locale", async () => {
  const response = await request("/", {
    headers: { "accept-language": "id-ID,id;q=0.9" },
  });
  await response.body?.cancel();
  assert.equal(response.status, 307);
  assert.equal(
    new URL(response.headers.get("location"), baseUrl).pathname,
    "/id",
  );
});

for (const [locale, htmlLang] of [
  ["en", "en"],
  ["id", "id"],
  ["de", "de"],
  ["zh", "zh-CN"],
]) {
  test(`renders the ${locale} homepage and Trainge story`, async () => {
    const home = await request(`/${locale}`);
    assert.equal(home.status, 200);
    assert.ok((await home.text()).includes(`<html lang="${htmlLang}"`));

    const trainge = await request(`/${locale}/work/trainge`);
    assert.equal(trainge.status, 200);
    const html = await trainge.text();
    assert.ok(html.includes('id="developer-experience-tab"'));
    assert.ok(html.includes('id="developer-experience-result"'));
  });
}

test("returns 404 for an unknown work slug", async () => {
  const response = await request("/en/work/unknown-project");
  await response.body?.cancel();
  assert.equal(response.status, 404);
});
