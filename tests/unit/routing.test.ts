import assert from "node:assert/strict";
import { test } from "node:test";
import { unstable_doesMiddlewareMatch } from "next/experimental/testing/server";
import { NextRequest } from "next/server";
import { getPathLocale, hasLocale, localePath, replaceLocalePath } from "@/lib/i18n/config";
import { config, proxy } from "@/proxy";

const origin = "https://portfolio.example";

test("recognizes locale segments and replaces the locale without dropping the route", () => {
  assert.equal(hasLocale("zh"), true);
  assert.equal(hasLocale("zh-CN"), false);
  assert.equal(localePath("id", "#selected-work"), "/id#selected-work");
  assert.equal(getPathLocale("/de/work/trainge"), "de");
  assert.equal(getPathLocale("/deutsch/work/trainge"), "en");
  assert.equal(replaceLocalePath("/en/work/trainge", "zh"), "/zh/work/trainge");
  assert.equal(replaceLocalePath("/work/trainge", "zh"), "/zh");
});

test("a valid locale cookie wins over browser preferences and preserves the URL", () => {
  const request = new NextRequest(`${origin}/work/wedding-rsvp?source=home`, {
    headers: { cookie: "NEXT_LOCALE=zh", "accept-language": "de-DE" },
  });
  const response = proxy(request);

  assert.equal(response.status, 307);
  assert.equal(response.headers.get("location"), `${origin}/zh/work/wedding-rsvp?source=home`);
  assert.equal(response.cookies.get("NEXT_LOCALE")?.value, "zh");
});

test("an invalid locale cookie falls back to the highest ranked supported language", () => {
  const request = new NextRequest(origin, {
    headers: { cookie: "NEXT_LOCALE=fr", "accept-language": "fr-FR,de-DE;q=0.9,id;q=0.8" },
  });
  const response = proxy(request);

  assert.equal(response.headers.get("location"), `${origin}/de`);
  assert.equal(response.cookies.get("NEXT_LOCALE")?.value, "de");
});

test("missing or unsupported browser languages use English", () => {
  for (const language of ["", "fr-FR", "*"]) {
    const request = new NextRequest(origin, { headers: { "accept-language": language } });
    assert.equal(proxy(request).headers.get("location"), `${origin}/en`, language);
  }
});

test("a localized request keeps its route even when the locale cookie differs", () => {
  const request = new NextRequest(`${origin}/id/work/trainge`, {
    headers: { cookie: "NEXT_LOCALE=de" },
  });
  const response = proxy(request);

  assert.equal(response.headers.get("location"), null);
  assert.equal(response.headers.get("x-middleware-request-x-pathname"), "/id/work/trainge");
  assert.equal(response.cookies.get("NEXT_LOCALE"), undefined);
});

test("the proxy matches pages and leaves asset and API requests alone", () => {
  for (const url of ["/", "/id/work/trainge"]) {
    assert.equal(unstable_doesMiddlewareMatch({ config, url }), true, url);
  }

  for (const url of ["/api/status", "/_next/static/app.js", "/_next/image?url=%2Fportrait.png", "/icon", "/favicon.ico", "/robots.txt", "/models/phone.glb"]) {
    assert.equal(unstable_doesMiddlewareMatch({ config, url }), false, url);
  }
});
