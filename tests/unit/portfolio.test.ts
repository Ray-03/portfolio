import assert from "node:assert/strict";
import { statSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { test } from "node:test";
import { locales, type Locale } from "@/lib/i18n/config";
import { de } from "@/lib/i18n/dictionaries/de";
import { en, type Dictionary } from "@/lib/i18n/dictionaries/en";
import { id } from "@/lib/i18n/dictionaries/id";
import { zh } from "@/lib/i18n/dictionaries/zh";
import { composeHome } from "@/lib/portfolio/compose-home";
import { composeWork } from "@/lib/portfolio/compose-work";
import { getWorkArticleMedia, getWorkPreview } from "@/lib/portfolio/work-media";
import { isWorkSlug, workPath, workSlugs } from "@/lib/portfolio/work-slugs";

const dictionaries: Record<Locale, Dictionary> = { de, en, id, zh };

test("public work slugs reject unknown or retired routes", () => {
  assert.equal(isWorkSlug("wedding-rsvp"), true);
  assert.equal(isWorkSlug("trainge-seo-i18n"), false);
  assert.equal(isWorkSlug("missing-project"), false);
  assert.equal(workPath("wedding-rsvp"), "/work/wedding-rsvp");
});

test("certifications group by issuer despite capitalization and whitespace", () => {
  const [sample] = en.about.certifications;
  const first = { ...sample, issuer: "Amazon Web Services" };
  const second = { ...sample, issuer: " amazon web services ", name: "Second credential" };
  const other = { ...sample, issuer: "Binus University" };
  const home = composeHome({
    ...en,
    about: { ...en.about, certifications: [first, other, second] },
  }, "en");

  assert.deepEqual(home.certificationGroups.map((group) => group.issuer), [first.issuer, other.issuer]);
  assert.deepEqual(home.certificationGroups[0].certifications, [first, second]);
});

test("registered work media dimensions match the actual files", async () => {
  const requireFromNext = createRequire(require.resolve("next/package.json"));
  const sharp = requireFromNext("sharp") as typeof import("sharp").default;

  for (const slug of workSlugs) {
    const articleMedia = getWorkArticleMedia(en, slug);
    const preview = getWorkPreview(en, slug);

    for (const image of preview ? [preview, ...articleMedia] : articleMedia) {
      const { width, height } = await sharp(resolve("public", `.${image.src}`)).metadata();
      assert.deepEqual(
        { width: image.width, height: image.height },
        { width, height },
        `${image.src}: registered ${image.width}x${image.height}, actual ${width}x${height}`,
      );
    }
  }
});

for (const locale of locales) {
  const dictionary = dictionaries[locale];

  test(`composes the ${locale} homepage with localized project links and previews`, () => {
    const home = composeHome(dictionary, locale);
    assert.deepEqual(home.works.map(({ href }) => href), [
      `/${locale}/work/trainge`,
      `/${locale}/work/shopee-scale-and-seo`,
      `/${locale}/work/propertylimbrothers-market-view`,
      `/${locale}/work/wedding-rsvp`,
    ]);
    assert.equal(home.portfolioBuild.href, `/${locale}/work/portfolio-3d`);
    assert.equal(home.works[3].name, dictionary.portfolio.projects["wedding-rsvp"].name);
    assert.equal(home.works[3].preview?.caption, dictionary.portfolio.media.weddingHero.caption);
  });

  test(`preserves the ${locale} contribution links and gallery order`, () => {
    const trainge = composeWork(dictionary, locale, "trainge");
    const calendar = trainge.contributions.find(({ id }) => id === "room-calendar");
    const training = trainge.contributions.find(({ id }) => id === "self-training");
    const health = trainge.contributions.find(({ id }) => id === "body-composition");
    assert.equal(calendar?.productLink?.href, "https://trainge.com/en/calendar");
    assert.equal(calendar?.gallery?.images.length, 2);
    assert.equal(training?.productLink?.href, "https://trainge.com/en/self-training");
    assert.equal(training?.gallery?.twoColumns, true);
    assert.ok(health);
    assert.equal(health.gallery, undefined);

    const shopee = composeWork(dictionary, locale, "shopee-scale-and-seo");
    assert.deepEqual(shopee.contributions.map(({ id }) => id), ["lending-escrow", "treasure-chest"]);
    assert.deepEqual(
      shopee.contributions[1].blocks.find(({ id }) => id === "treasure-chest-action")?.paragraphs,
      dictionary.portfolio.projects["shopee-scale-and-seo"].treasureChest.approach,
    );
    assert.ok(shopee.contributions.every(({ gallery }) => !gallery));

    const wedding = composeWork(dictionary, locale, "wedding-rsvp");
    assert.equal(wedding.backHref, `/${locale}#selected-work`);
    assert.equal(wedding.productLink?.href, "https://richard-wedding-rsvp.vercel.app/");
    assert.equal(wedding.contributions[0].gallery?.featuredFirst, true);
    assert.deepEqual(wedding.contributions[0].gallery?.images.map(({ src }) => src.split("/").at(-1)), [
      "wedding-hero.webp", "wedding-story.webp", "wedding-calendar.webp",
    ]);
  });

  test(`registered work media have ${locale} descriptions and nonempty files`, () => {
    for (const slug of workSlugs) {
      const articleMedia = getWorkArticleMedia(dictionary, slug);
      const preview = getWorkPreview(dictionary, slug);
      const displayedMedia = composeWork(dictionary, locale, slug).contributions
        .flatMap(({ gallery }) => gallery?.images ?? []);

      assert.deepEqual(
        displayedMedia.map(({ src }) => src).sort(),
        articleMedia.map(({ src }) => src).sort(),
        `${slug} article media`,
      );

      for (const image of preview ? [preview, ...articleMedia] : articleMedia) {
        assert.match(image.src, /^\/work-media\//);
        assert.ok(image.alt.trim(), `${image.src} alt text`);
        assert.ok(image.caption.trim(), `${image.src} caption`);
        assert.ok(image.width > 0 && image.height > 0, `${image.src} dimensions`);
        const file = statSync(resolve("public", `.${image.src}`));
        assert.ok(file.isFile() && file.size > 0, image.src);
      }
    }
  });
}
