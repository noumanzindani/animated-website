import { expect, test, type Page } from "@playwright/test";
import { settle, skipIntro } from "./helpers";

async function fillValid(page: Page) {
  await page.fill("#name", "Test Person");
  await page.fill("#email", "test@example.com");
  await page.selectOption("#country", "us");
  await page.fill("#message", "Hello, this is a test message long enough.");
  await page.locator("input[name=consent]").check();
}

test.describe("contact form with JavaScript", () => {
  test.beforeEach(async ({ page }) => skipIntro(page));

  test("empty submit: linked errors, focus on the first invalid field", async ({ page }) => {
    await page.goto("/contact");
    // Wait for hydration: a click before it does a native (no-JS) submit,
    // which is covered separately below and doesn't move focus.
    await settle(page);
    // A topic that needs a message ("Tell me when it opens" doesn't).
    await page.locator("label", { hasText: "A transfer" }).click();
    await expect(page.locator("input[name=topic][value=transfer]")).toBeChecked();
    await page.locator("main button[type=submit]").click();
    await expect(page.locator("#name")).toBeFocused();
    for (const id of ["name", "email", "message"]) {
      const field = page.locator(`#${id}`);
      await expect(field).toHaveAttribute("aria-invalid", "true");
      const describedBy = await field.getAttribute("aria-describedby");
      expect(describedBy).toBeTruthy();
      await expect(page.locator(`#${describedBy!.split(" ")[0]}`)).not.toBeEmpty();
    }
  });

  test("valid submit: honest confirmation receives focus", async ({ page }) => {
    await page.goto("/contact");
    await settle(page);
    await fillValid(page);
    await page.locator("main button[type=submit]").click();
    await expect(page.getByText("checked but not sent")).toBeVisible();
    await expect.poll(() => page.evaluate(() => document.activeElement?.getAttribute("tabindex"))).toBe("-1");
  });
});

test.describe("contact form without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("server validation keeps entries and flags only the bad field", async ({ page }, info) => {
    test.skip(info.project.name.startsWith("phone"), "same server path as desktop");
    await page.goto("/contact");
    await page.fill("#name", "Test Person");
    await page.fill("#email", "test@example.com");
    await page.locator("label", { hasText: "Press" }).click();
    await page.fill("#message", "too short");
    await page.locator("input[name=consent]").check();
    await Promise.all([page.waitForLoadState("load"), page.locator("main button[type=submit]").click()]);
    await expect(page.locator("#message")).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#name")).toHaveValue("Test Person");
    await expect(page.locator("input[name=topic][value=press]")).toBeChecked();
    await expect(page.locator("input[name=consent]")).toBeChecked();
    await expect(page.locator("main [aria-invalid=true]")).toHaveCount(1);

    await page.fill("#message", "Hello, this is a test message long enough.");
    await page.locator("main button[type=submit]").click();
    await expect(page.getByText("checked but not sent")).toBeVisible();
  });
});

test.describe("contact topics", () => {
  test.beforeEach(async ({ page }) => skipIntro(page));

  test("before launch the default topic is 'Tell me when it opens', its message is optional, and business is hidden", async ({ page }) => {
    await page.goto("/contact");
    await settle(page);
    await expect(page.locator("input[name=topic][value=notify]")).toBeChecked();
    await expect(page.locator("input[name=topic][value=business]")).toHaveCount(0);
    await page.fill("#name", "Test Person");
    await page.fill("#email", "test@example.com");
    await page.locator("input[name=consent]").check();
    // This topic needs to know where the person would send from.
    await page.locator("main button[type=submit]").click();
    await expect(page.locator("#country-error")).toBeVisible();
    await page.selectOption("#country", "uk");
    await page.locator("main button[type=submit]").click();
    await expect(page.getByText("checked but not sent")).toBeVisible();
  });
});
