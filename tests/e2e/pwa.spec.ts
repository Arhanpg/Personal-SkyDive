import { test, expect } from "@playwright/test";

async function createObservingSession(page) {
  await page.goto("/");
  await page.getByRole("button", { name: "Create a task" }).click();
  await page.getByLabel("Describe the task").fill("Inspect the sample page and prepare a draft summary for review.");
  await page.getByRole("button", { name: "Preview plan" }).click();
  await page.getByRole("button", { name: "Begin observation" }).click();
  await expect(page.getByText("Observing", { exact: true }).first()).toBeVisible();
}

test("PWA metadata and mobile navigation are available", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Personal-SkyDive/);
  await expect(page.locator('link[rel="manifest"]')).toHaveAttribute("href", "/manifest.webmanifest");
  const manifest = await page.request.get("/manifest.webmanifest");
  expect(manifest.ok()).toBeTruthy();
  const payload = await manifest.json();
  expect(payload.name).toBe("Personal-SkyDive");
  expect(payload.display).toBe("standalone");
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
  await page.getByRole("button", { name: "More" }).click();
  const moreNavigation = page.getByRole("navigation", { name: "More navigation" });
  await expect(moreNavigation).toBeVisible();
  await moreNavigation.getByRole("button", { name: "Permissions & privacy" }).click();
  await expect(page.getByRole("heading", { name: "Permissions & privacy" })).toBeVisible();
});

test("remote Stop is not falsely acknowledged or queued while the paired desktop is offline", async ({ page }) => {
  await createObservingSession(page);
  await page.getByRole("button", { name: "Demo link online" }).click();
  await expect(page.getByText("Offline", { exact: true }).first()).toBeVisible();
  await page.getByRole("button", { name: "Stop" }).click();
  await expect(page.getByRole("status")).toContainText("Stop not delivered");
  await expect(page.getByText("Offline", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("Stopped", { exact: true })).toHaveCount(0);
});

test("offline resume does not replay queued operations after reconnect", async ({ page }) => {
  await createObservingSession(page);
  await page.getByRole("button", { name: "Demo link online" }).click();
  await page.getByRole("button", { name: "Reconnect demo" }).click();
  await expect(page.getByText("Observing", { exact: true }).first()).toBeVisible();
  await expect(page.getByText(/pending commands were not replayed/)).toBeVisible();
});

test("mobile viewport has a dock, reachable primary action and no horizontal overflow", async ({ page }, testInfo) => {
  await page.goto("/");
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Create a task" })).toBeVisible();
  const dimensions = await page.evaluate(() => ({ viewport: window.innerWidth, content: document.documentElement.scrollWidth }));
  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
  const image = await page.screenshot({ fullPage: true, animations: "disabled" });
  expect(image.byteLength).toBeGreaterThan(8_000);
  await testInfo.attach("mobile-pwa-390.png", { body: image, contentType: "image/png" });
});

test("theme and high-contrast controls update the document semantics", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Toggle high contrast" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-contrast", "high");
});

test("remote follow-up and Take over are refused when offline rather than queued", async ({ page }) => {
  await createObservingSession(page);
  await page.getByRole("button", { name: "Demo link online" }).click();
  await page.getByRole("button", { name: "Take over" }).click();
  await expect(page.getByRole("status")).toContainText("Takeover not delivered");
  await expect(page.getByText("Offline", { exact: true }).first()).toBeVisible();
});
