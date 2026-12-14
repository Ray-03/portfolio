import { expect, test } from "@playwright/test";

test("switching locale keeps the case study, query, and contribution anchor", async ({ page }) => {
  await page.goto("/en/work/trainge?source=e2e#room-calendar");

  const languages = page.getByRole("navigation", { name: "Language" });
  await languages.getByRole("button", { name: /Bahasa Indonesia/ }).click();

  await expect(page).toHaveURL(/\/id\/work\/trainge\?source=e2e#room-calendar$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "id");
  await expect(page.locator("#room-calendar")).toBeVisible();
});

test("the screenshot dialog opens by keyboard and returns focus on Escape", async ({ page }) => {
  await page.goto("/en/work/wedding-rsvp");

  const calendar = page.getByRole("button", { name: /View full-size screenshot.*The Celebration/ });
  await calendar.focus();
  await page.keyboard.press("Space");

  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("img")).toHaveAttribute(
    "src",
    "/work-media/wedding-rsvp/overview/wedding-calendar.webp",
  );

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(calendar).toBeFocused();
});

test("Selected Work stays usable when the phone model fails to load", async ({ page, baseURL }) => {
  const origin = new URL("/", baseURL).origin;
  let blockedPhoneModel = false;
  await page.route((url) => url.origin === origin && url.pathname === "/models/phone.glb", async (route) => {
    blockedPhoneModel = true;
    await route.abort("failed");
  });

  await page.goto("/en");
  const stage = page.locator('[data-phone-parallax="stage"]');
  await stage.scrollIntoViewIfNeeded();

  await expect(stage).toHaveAttribute("data-scene-status", "unavailable", { timeout: 15_000 });
  expect(blockedPhoneModel).toBe(true);
  await expect(stage.getByRole("status")).toHaveText("The 3D scene is unavailable.");
  await expect(stage.getByRole("status")).toBeVisible();

  await page.locator("#selected-work").getByRole("link", { name: /Trainge/ }).click();
  await expect(page).toHaveURL(/\/en\/work\/trainge$/);
});

test.describe("Selected Work on touch screens", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  test("only the tapped card shows feedback while its detail is loading", async ({ page }) => {
    const project = "/en/work/propertylimbrothers-market-view";
    await page.route(
      (url) => url.pathname === project && url.searchParams.has("_rsc"),
      async (route) => {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        await route.continue();
      },
    );

    await page.goto("/en");
    const work = page.locator("#selected-work");
    const card = work.locator(`a[href="${project}"]`);
    const loading = work.getByRole("status").filter({ hasText: "Loading case study…" });
    await card.tap();
    await expect(card.getByRole("status")).toHaveText("Loading case study…", { timeout: 500 });
    await expect(loading).toHaveCount(1);
    await expect(page.locator("article h1")).toBeVisible();
    await expect(loading).toHaveCount(0);

    await page.goBack();
    await expect(card).toBeVisible();
    await expect(card.getByRole("status")).toBeEmpty();
  });
});

test("Selected Work supports keyboard navigation", async ({ page }) => {
  await page.goto("/en");
  const card = page.locator('#selected-work a[href="/en/work/trainge"]');
  await card.focus();
  await expect(card).toBeFocused();
  await card.press("Enter");
  await expect(page).toHaveURL(/\/en\/work\/trainge$/);
  await expect(page.locator("article h1")).toBeVisible();
});

test("horizontal recommendations snap to full cards", async ({ page }) => {
  test.setTimeout(60_000);
  for (const width of [390, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const locale of ["en", "id", "de", "zh"]) {
      await page.goto(`/${locale}`, { waitUntil: "domcontentloaded" });
      const carousel = page.locator('[role="group"][aria-labelledby="testimonials-heading"]');
      await expect(carousel.locator("figure")).toHaveCount(5);
      const fits = await carousel.evaluate((element) => {
        const cards = Array.from(element.querySelectorAll("figure"));
        const fitsViewport = (card: HTMLElement) => {
          const bounds = element.getBoundingClientRect();
          const rect = card.getBoundingClientRect();
          return rect.left >= bounds.left - 1 &&
            rect.right <= bounds.right + 1 &&
            card.scrollHeight <= card.clientHeight + 1;
        };
        const bounds = element.getBoundingClientRect();
        const first = cards[0].getBoundingClientRect();
        const second = cards[1].getBoundingClientRect();
        const third = cards[2].getBoundingClientRect();
        const layoutFits = window.innerWidth >= 640
          ? Math.abs(second.left - third.left) <= 1 &&
            third.top >= second.bottom &&
            Math.abs(first.height - second.height) > 1
          : second.left >= first.right && Math.abs(first.top - second.top) <= 1;
        const firstPageFits = cards.filter((card) => {
          const rect = card.getBoundingClientRect();
          return rect.right > bounds.left + 1 && rect.left < bounds.right - 1;
        }).every(fitsViewport);
        element.scrollLeft = element.scrollWidth;
        return layoutFits && firstPageFits && element.scrollLeft > 0 &&
          fitsViewport(cards[cards.length - 1]);
      });
      expect(fits, `${locale} at ${width}px`).toBe(true);
    }
  }
});
