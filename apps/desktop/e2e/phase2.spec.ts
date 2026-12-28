import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

async function startTask(page: Page, goal = "Review this page and prepare a concise summary for me.") {
  await page.goto("/");
  await page.getByRole("button", { name: "Create a task" }).click();
  await page.getByLabel("Describe the task").fill(goal);
  await page.getByRole("button", { name: "Preview plan" }).click();
  await expect(page.getByRole("heading", { name: "Review the plan" })).toBeVisible();
}

async function startObservation(page: Page) {
  await page.getByRole("button", { name: "Begin observation" }).click();
  await expect(page.getByRole("heading", { name: "Live task" })).toBeVisible();
  await expect(page.getByText("Observing", { exact: true }).first()).toBeVisible();
}

async function openApproval(page: Page) {
  await startObservation(page);
  await page.getByRole("button", { name: "Request protected-action approval" }).click();
  await expect(page.getByRole("heading", { name: "Review this exact action" })).toBeVisible();
}

test("the supervised plan → observe → exact approval → verify flow is visible", async ({ page }) => {
  await startTask(page);
  await expect(page.getByText("Mode", { exact: true })).toBeVisible();
  await expect(page.getByText("Target scope", { exact: true })).toBeVisible();
  await expect(page.getByText("Always confirm", { exact: true })).toBeVisible();

  await openApproval(page);
  await expect(page.getByText("https://example.test/register")).toBeVisible();
  await expect(page.getByText("sha256: 8F1C…4A92 (illustrative)")).toBeVisible();
  await expect(page.getByText("Local only", { exact: true })).toBeVisible();
  await expect(page.getByText("Sample name: [REDACTED]")).toBeVisible();

  await page.getByRole("button", { name: "Approve this exact action" }).click();
  await expect(page.getByText("Completed", { exact: true }).first()).toBeVisible();
  await expect(page.getByText(/No form was submitted and no external data was sent/)).toBeVisible();
});

test("denied protected action is explicit and cannot be mistaken for success", async ({ page }) => {
  await startTask(page);
  await openApproval(page);
  await page.getByRole("button", { name: "Deny action" }).click();
  await expect(page.getByText("Failed", { exact: true }).first()).toBeVisible();
  await expect(page.getByRole("heading", { name: "Action refused" })).toBeVisible();
});

test("expired approval remains unusable and requires a fresh review", async ({ page }) => {
  await startTask(page);
  await openApproval(page);
  await page.getByRole("button", { name: "Simulate approval expiry for testing" }).click();
  await expect(page.getByText("EXPIRED", { exact: true })).toBeVisible();
  await expect(page.getByText("Failed", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("The preview expired. A new observation and approval are required.")).toBeVisible();
});

test("Pause, Resume and Stop are visible; resume goes through a fresh observation", async ({ page }) => {
  await startTask(page);
  await startObservation(page);
  const before = await page.locator(".observation-meta").innerText();
  await page.getByRole("button", { name: "Pause" }).click();
  await expect(page.getByText("Paused", { exact: true }).first()).toBeVisible();
  await page.getByRole("button", { name: "Resume" }).click();
  await expect(page.getByText("Observing", { exact: true }).first()).toBeVisible();
  await expect(page.locator(".card-heading").filter({ hasText: "Observation preview" })).toContainText("OBS-DEMO-");
  const after = await page.locator(".observation-meta").innerText();
  expect(after).toContain("Fresh");
  expect(before).not.toBe("");
  await page.getByRole("button", { name: "Stop", exact: true }).click();
  await expect(page.getByText("Stopped", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("The demonstration will not resume automatically.")).toBeVisible();
});

test("voice/text switch shows Listening without accessing the microphone", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Create a task" }).click();
  await page.getByRole("button", { name: "Preview voice" }).click();
  await expect(page.getByText("Listening", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("Listening · simulated")).toBeVisible();
  await expect(page.getByText(/No microphone permission was requested/)).toBeVisible();
  await page.getByRole("button", { name: "Use text" }).click();
  await page.getByLabel("Describe the task").fill("Use the editable transcript and prepare a reviewable note.");
  await page.getByRole("button", { name: "Preview plan" }).click();
  await expect(page.getByRole("heading", { name: "Review the plan" })).toBeVisible();
  await expect(page.getByText("Planning", { exact: true }).first()).toBeVisible();
});

test("global command shortcut opens an accessible dialog and Escape closes it", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Alt+Shift+Space");
  const dialog = page.getByRole("dialog", { name: "What should SkyDive do?" });
  await expect(dialog).toBeVisible();
  await expect(page.getByLabel("Task instruction")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("offline companion never claims Pause or Stop was delivered or queues stale commands", async ({ page }) => {
  await page.goto("/?surface=web");
  await page.getByRole("button", { name: "Create a task" }).click();
  await page.getByLabel("Describe the task").fill("Prepare a reviewable task on the paired desktop.");
  await page.getByRole("button", { name: "Preview plan" }).click();
  await startObservation(page);
  await page.getByRole("button", { name: "Demo link online" }).click();
  await expect(page.getByText("Offline", { exact: true }).first()).toBeVisible();

  await page.getByRole("button", { name: "Pause" }).click();
  await expect(page.locator(".toast")).toContainText("Pause not delivered");
  await page.getByRole("button", { name: "Stop" }).click();
  await expect(page.locator(".toast")).toContainText("Stop not delivered");
  await expect(page.getByText("Offline", { exact: true }).first()).toBeVisible();

  await page.getByRole("button", { name: "Reconnect demo" }).click();
  await expect(page.getByText("Observing", { exact: true }).first()).toBeVisible();
  await expect(page.locator(".toast")).toContainText("pending commands were not replayed");
});

test("responsive desktop, tablet and iPhone-sized layouts fit the viewport", async ({ page }) => {
  const cases = [
    { name: "desktop", width: 1440, height: 1000 },
    { name: "tablet", width: 820, height: 1180 },
    { name: "iphone", width: 390, height: 844 },
  ];
  await mkdir(path.resolve("test-results/screenshots"), { recursive: true });
  for (const item of cases) {
    await page.setViewportSize({ width: item.width, height: item.height });
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Your workspace" })).toBeVisible();
    const widths = await page.evaluate(() => ({
      document: document.documentElement.scrollWidth,
      viewport: document.documentElement.clientWidth,
    }));
    expect(widths.document).toBeLessThanOrEqual(widths.viewport + 1);
    if (item.width <= 700) {
      await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
    }
    await page.screenshot({
      path: path.resolve("test-results/screenshots", `phase2-${item.name}.png`),
      fullPage: true,
    });
  }
});

test("home, task, approval and diagnostics pass axe accessibility scans", async ({ page }) => {
  const scan = async (label: string) => {
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    const critical = results.violations.filter(item => ["critical", "serious"].includes(item.impact ?? ""));
    expect(critical, `${label}: ${critical.map(v => v.id + ": " + v.help).join("; ")}`).toHaveLength(0);
  };

  await page.goto("/");
  await scan("home");
  await page.getByRole("button", { name: "Create a task" }).click();
  await scan("new task");
  await page.getByLabel("Describe the task").fill("Review the test fixture and summarize it.");
  await page.getByRole("button", { name: "Preview plan" }).click();
  await page.getByRole("button", { name: "Begin observation" }).click();
  await page.getByRole("button", { name: "Request protected-action approval" }).click();
  await scan("approval");
  await page.getByRole("button", { name: "Deny action" }).click();
  await page.getByRole("button", { name: "Diagnostics" }).click();
  await scan("diagnostics");
});
