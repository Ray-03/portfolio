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
