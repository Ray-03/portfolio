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

const locales = ["en", "id", "zh", "de"];
const alternateLocales = {
  en: "en",
  id: "id",
  de: "de",
  "x-default": "en",
};

const localizedHomeTitles = {
  en: "Richard Rinaldy | Full-Stack Product Engineer",
  id: "Richard Rinaldy | Full-Stack Product Engineer · Portofolio",
  de: "Richard Rinaldy | Full-Stack-Produktentwickler",
  zh: "Richard Rinaldy | 全栈产品工程师",
};

function expectedAlternates(path, siteUrl) {
  const chineseLanguage = path.startsWith("/work/") ? "zh-Hant" : "zh-CN";
  return Object.fromEntries(
    Object.entries({ ...alternateLocales, [chineseLanguage]: "zh" }).map(
      ([lang, locale]) => [lang, `${siteUrl}/${locale}${path}`],
    ),
  );
}

function checkLocalizedMetadata(html, locale, path = "") {
  const canonicalPath = `/${locale}${path}`;
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.ok(canonical?.endsWith(canonicalPath), canonicalPath);
  const siteUrl = canonical.slice(0, -canonicalPath.length);
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    assert.equal(siteUrl, process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, ""));
  }
  const alternates = Object.fromEntries(
    Array.from(html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/gi), ([, lang, href]) => [lang, href]),
  );
  assert.deepEqual(alternates, expectedAlternates(path, siteUrl), canonicalPath);
  const jsonLd = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  assert.ok(jsonLd, canonicalPath);
  const data = JSON.parse(jsonLd);
  if (path) {
    assert.equal(data["@type"], "Article", canonicalPath);
    assert.equal(data.inLanguage, locale === "zh" ? "zh-Hant" : locale, canonicalPath);
    assert.equal(data.url, canonical, canonicalPath);
  } else {
    const profile = data["@graph"].find((node) => node["@type"] === "ProfilePage");
    assert.equal(profile?.inLanguage, locale === "zh" ? "zh-CN" : locale, canonicalPath);
    assert.equal(profile.url, canonical, canonicalPath);
  }
}

const contributionIds = [
  "venue-booking",
  "room-calendar",
  "body-composition",
  "self-training",
  "technical-seo",
  "developer-experience",
];

const workStories = {
  "shopee-scale-and-seo": ["lending-escrow", "treasure-chest"],
  "propertylimbrothers-market-view": ["propertylimbrothers-market-view"],
  "wedding-rsvp": ["wedding-rsvp"],
  "portfolio-3d": ["portfolio-3d"],
};

const weddingCover = "/work-media/wedding-rsvp/overview/wedding-hero.webp";
const weddingArticleImages = [
  weddingCover,
  "/work-media/wedding-rsvp/overview/wedding-story.webp",
  "/work-media/wedding-rsvp/overview/wedding-calendar.webp",
];
const weddingInvitationScale = {
  en: "Approximately 1,000 invitations",
  id: "Sekitar 1.000 undangan",
  de: "Rund 1.000 Einladungen",
  zh: "約 1,000 份邀請函",
};

function getSubheadings(html) {
  return Array.from(
    html.matchAll(/<h3[^>]*>([^<]+)<\/h3>/g),
    ([, label]) => label.replaceAll("&amp;", "&"),
  );
}

function checkWorkTemplate(html, ids, path) {
  assert.doesNotMatch(html, /role="tab(list|panel)?"/, path);
  const index = html.match(/<nav aria-labelledby="work-contents-heading"[^>]*>(.*?)<\/nav>/s);
  assert.ok(index, path);
  assert.deepEqual(
    Array.from(index[1].matchAll(/href="#([^"]+)"/g), ([, id]) => id),
    ids,
    path,
  );
  const sections = Array.from(
    html.matchAll(/<section id="([^"]+)" data-work-contribution[^>]*>(.*?)<\/section>/gs),
  );
  assert.deepEqual(sections.map(([, id]) => id), ids, path);
  return sections;
}

for (const [locale, htmlLang, labels] of [
  ["en", "en", ["The Problem", "The Context", "Engineering Approach", "Outcome", "Testing & Validation", "Project Availability", "Public Demo"]],
  ["id", "id", ["Masalah", "Konteks", "Pendekatan Teknis", "Hasil", "Pengujian & Validasi", "Ketersediaan Proyek", "Demo Publik"]],
  ["de", "de", ["Ausgangslage", "Kontext", "Technischer Ansatz", "Ergebnis", "Tests & Validierung", "Projektverfügbarkeit", "Öffentliche Demo"]],
  ["zh", "zh-CN", ["問題", "背景", "工程做法", "成果", "測試與驗證", "專案現況", "公開展示"]],
]) {
  const [problem, context, approach, outcome, testing, availability, demo] = labels;
  const contributionLabels = {
    "propertylimbrothers-market-view": [problem, approach, outcome, availability],
    "lending-escrow": [context, approach, outcome, availability],
    "treasure-chest": [context, approach, outcome],
    "wedding-rsvp": [problem, approach, outcome, testing, demo],
    "portfolio-3d": [context, approach, outcome, testing],
  };
  test(`renders the ${locale} homepage and localized Work articles`, async () => {
    const home = await request(`/${locale}`);
    assert.equal(home.status, 200);
    const homeHtml = await home.text();
    assert.doesNotMatch(homeHtml, /id="interests-heading"/);
    assert.ok(homeHtml.includes(`<html lang="${htmlLang}"`));
    checkLocalizedMetadata(homeHtml, locale);
    const title = localizedHomeTitles[locale];
    if (title) {
      assert.ok(homeHtml.includes(`<title>${title}</title>`));
      assert.ok(homeHtml.includes(`<meta property="og:title" content="${title}"`));
      assert.ok(homeHtml.includes(`<meta name="twitter:title" content="${title}"`));
    }
    assert.ok(!homeHtml.includes(String.raw`\"traingeWork\":`), "Work copy is not serialized on the homepage");

    const traingePath = `/${locale}/work/trainge`;
    assert.ok(homeHtml.includes(`href="${traingePath}"`));
    const trainge = await request(traingePath);
    assert.equal(trainge.status, 200);
    const traingeHtml = await trainge.text();
    checkLocalizedMetadata(traingeHtml, locale, "/work/trainge");
    assert.ok(!traingeHtml.includes(String.raw`\"techStackGroups\":`), "Home copy is not serialized on Work");
    const sections = checkWorkTemplate(traingeHtml, contributionIds, traingePath);
    for (const [, id, section] of sections) {
      const headings = [problem, approach, outcome];
      if (id === "venue-booking" || id === "technical-seo") headings.push(testing);
      assert.deepEqual(getSubheadings(section), headings, id);
    }
    for (const href of ["https://trainge.com/tw/home", "https://trainge.com/en/calendar", "https://trainge.com/en/self-training"]) {
      assert.ok(traingeHtml.includes(`href="${href}"`), href);
    }

    for (const [slug, stories] of Object.entries(workStories)) {
      const path = `/${locale}/work/${slug}`;
      assert.ok(homeHtml.includes(`href="${path}"`), path);
      const response = await request(path);
      assert.equal(response.status, 200, path);
      const html = await response.text();
      checkLocalizedMetadata(html, locale, `/work/${slug}`);
      if (locale === "zh") assert.match(html, /<article data-work-article[^>]*lang="zh-Hant"/);
      const contributions = checkWorkTemplate(html, stories, path);
      if (slug === "wedding-rsvp") {
        const header = html.match(/<article data-work-article[^>]*><header[^>]*>(.*?)<\/header>/s)?.[1];
        assert.ok(header?.includes(weddingInvitationScale[locale]), path);
        assert.ok(header.includes('href="https://richard-wedding-rsvp.vercel.app/"'), path);
        const images = Array.from(
          contributions[0][2].matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g),
          ([, src]) => src,
        );
        assert.deepEqual(images, weddingArticleImages, path);
      }
      assert.equal(
        html.includes("data-work-gallery"),
        slug !== "shopee-scale-and-seo",
        path,
      );
      for (const [, story, storyHtml] of contributions) {
        assert.deepEqual(getSubheadings(storyHtml), contributionLabels[story], `${path}#${story}`);
        const previousFragments = story === "treasure-chest"
          ? ["treasure-chest-task", "treasure-chest-proof"]
          : ["role", "proof"];
        for (const fragment of previousFragments) {
          assert.ok(storyHtml.includes(`id="${fragment}"`), `${path}#${fragment}`);
        }
      }
    }
  });
}

test("returns 404 for an unknown work slug", async () => {
  const response = await request("/en/work/unknown-project");
  await response.body?.cancel();
  assert.equal(response.status, 404);
});

test("serves localized Open Graph images and limits the phone preview to development", async () => {
  for (const locale of locales) {
    const ogPath = `/${locale}/opengraph-image`;
    const image = await request(ogPath);
    await image.body?.cancel();
    assert.equal(image.status, 200, ogPath);
    assert.match(image.headers.get("content-type") ?? "", /^image\/png\b/, ogPath);

    const previewPath = `/${locale}/phone-oob`;
    const preview = await request(previewPath);
    await preview.body?.cancel();
    assert.equal(preview.status, 404, previewPath);
  }
});

test("publishes robots rules and the sitemap URL", async () => {
  const response = await request("/robots.txt");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/plain\b/);
  const rules = await response.text();
  assert.match(rules, /^User-Agent: \*\r?$/im);
  assert.match(rules, /^Allow: \/\r?$/m);
  assert.match(rules, /^Disallow: \/api\/\r?$/m);
  const sitemap = rules.match(/^Sitemap: (\S+)\r?$/m)?.[1];
  assert.ok(sitemap);
  assert.equal(new URL(sitemap).pathname, "/sitemap.xml");
});

test("keeps the locale cookie and legacy project redirect", async () => {
  const home = await request("/", {
    headers: { "accept-language": "id-ID", cookie: "NEXT_LOCALE=zh" },
  });
  await home.body?.cancel();
  assert.equal(home.status, 307);
  assert.equal(new URL(home.headers.get("location"), baseUrl).pathname, "/zh");

  const legacy = await request("/de/work/trainge-seo-i18n");
  await legacy.body?.cancel();
  assert.equal(legacy.status, 308);
  assert.equal(new URL(legacy.headers.get("location"), baseUrl).pathname, "/de/work/trainge");
});

test("publishes sitemap alternates for all 24 localized pages", async () => {
  const response = await request("/sitemap.xml");
  assert.equal(response.status, 200);
  const sitemap = await response.text();
  const entries = new Map(Array.from(
    sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>([\s\S]*?)<\/url>/g),
    ([, loc, links]) => [new URL(loc).pathname, { loc: new URL(loc), links }],
  ));
  assert.equal(entries.size, 24);

  const paths = ["", "/work/trainge", ...Object.keys(workStories).map((slug) => `/work/${slug}`)];
  for (const path of paths) {
    for (const locale of locales) {
      const entry = entries.get(`/${locale}${path}`);
      assert.ok(entry, `/${locale}${path}`);
      const { loc, links } = entry;
      if (process.env.NEXT_PUBLIC_SITE_URL) {
        assert.equal(loc.origin, process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, ""));
      }
      const alternates = Object.fromEntries(Array.from(
        links.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g),
        ([, lang, href]) => [lang, href],
      ));
      assert.deepEqual(alternates, expectedAlternates(path, loc.origin));
    }
  }
});

test("serves the active Wedding RSVP screenshots and retires unused assets", async () => {
  for (const [path, status] of [
    ...weddingArticleImages.map((image) => [image, 200]),
    ["/work-media/wedding-rsvp/gallery/wedding-hero.webp", 404],
    ["/work-media/wedding-rsvp/gallery/wedding-gallery-1.webp", 404],
    ["/tech-stack/zustand.svg", 404],
  ]) {
    const response = await request(path);
    await response.body?.cancel();
    assert.equal(response.status, status, path);
  }
});
