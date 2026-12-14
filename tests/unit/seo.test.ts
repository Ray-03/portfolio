import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import { buildPersonJsonLd, buildWorkJsonLd, getLanguageAlternates, getSiteUrl, getWorkUrl } from "@/lib/seo";

const siteUrl = "https://portfolio.example";

function setSiteEnvironment(t: TestContext, publicUrl?: string, vercelUrl?: string) {
  for (const [key, value] of Object.entries({ NEXT_PUBLIC_SITE_URL: publicUrl, VERCEL_URL: vercelUrl })) {
    const original = process.env[key];
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;

    t.after(() => {
      if (original === undefined) delete process.env[key];
      else process.env[key] = original;
    });
  }
}

test("the configured site URL overrides Vercel and drops its trailing slash", (t) => {
  setSiteEnvironment(t, `${siteUrl}/`, "preview.vercel.app");
  assert.equal(getSiteUrl(), siteUrl);
});

test("Vercel supplies the site URL when no public URL is configured", (t) => {
  setSiteEnvironment(t, undefined, "preview.vercel.app");
  assert.equal(getSiteUrl(), "https://preview.vercel.app");
});

test("local verification can resolve canonical URLs without deployment settings", (t) => {
  setSiteEnvironment(t);
  assert.equal(getSiteUrl(), "http://localhost:3000");
});

test("homepage and project alternates use the script of their respective Chinese content", () => {
  assert.equal(getWorkUrl("id", "wedding-rsvp", siteUrl), `${siteUrl}/id/work/wedding-rsvp`);
  assert.deepEqual(getLanguageAlternates(siteUrl), {
    en: `${siteUrl}/en`,
    id: `${siteUrl}/id`,
    de: `${siteUrl}/de`,
    "zh-CN": `${siteUrl}/zh`,
    "x-default": `${siteUrl}/en`,
  });
  assert.deepEqual(getLanguageAlternates(siteUrl, "/work/wedding-rsvp"), {
    en: `${siteUrl}/en/work/wedding-rsvp`,
    id: `${siteUrl}/id/work/wedding-rsvp`,
    de: `${siteUrl}/de/work/wedding-rsvp`,
    "zh-Hant": `${siteUrl}/zh/work/wedding-rsvp`,
    "x-default": `${siteUrl}/en/work/wedding-rsvp`,
  });
});

test("structured data links the localized profile and case study to the same author", (t) => {
  setSiteEnvironment(t, siteUrl);
  const profile = buildPersonJsonLd("zh", "Localized profile");
  const person = profile["@graph"].find((node) => node["@type"] === "Person");
  const page = profile["@graph"].find((node) => node["@type"] === "ProfilePage");
  const article = buildWorkJsonLd({
    locale: "zh",
    slug: "trainge",
    name: "Trainge",
    description: "Localized case study",
  });

  assert.ok(person);
  assert.equal(person.description, "Localized profile");
  assert.equal(page?.inLanguage, "zh-CN");
  assert.equal(page?.mainEntity?.["@id"], person["@id"]);
  assert.equal(article["@type"], "Article");
  assert.equal(article.url, `${siteUrl}/zh/work/trainge`);
  assert.equal(article.mainEntityOfPage, article.url);
  assert.equal(article.inLanguage, "zh-Hant");
  assert.equal(article.author["@id"], person["@id"]);
});
