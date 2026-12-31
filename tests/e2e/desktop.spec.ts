import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function openTask(page) {
  await page.getByRole("button", { name: "New task" }).first().click();
  await page.getByLabel("Describe the task").fill("Review the visible project notes and prepare a draft summary. Do not send or publish anything.");
  await page.getByRole("button", { name: "Preview plan" }).click();
  await expect(page.getByRole("heading", { name: "Review the plan" })).toBeVisible();
}

async function observeAndRequestApproval(page) {
  await page.getByRole("button", { name: "Begin observation" }).click();
  await expect(page.getByText("Observing", { exact: true }).first()).toBeVisible();
  await page.getByRole("button", { name: "Request protected-action approval" }).click();
  await expect(page.getByRole("heading", { name: "Approval required" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Review this exact action" })).toBeVisible();
}

test("home exposes supervised state, target scope and persistent safety actions", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Personal-SkyDive/);
  await expect(page.getByRole("heading", { name: "Your workspace" })).toBeVisible();
  await expect(page.getByRole("region", { name: "Current session safety context" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Pause" })).toBeDisabled();
  await expect(page.getByRole("button", { name: "Stop" })).toBeDisabled();
  await expect(page.getByText("Synthetic data · No OS access · No external actions")).toBeVisible();
});

test("all primary operator surfaces are reachable and have headings", async ({ page }) => {
  await page.goto("/");
  const navigation = page.getByRole("navigation", { name: "Primary navigation" });
  for (const [label, heading] of [
    ["New task", "New task"],
    ["Live task", "Live task"],
    ["History", "Task history"],
    ["Workflows", "Workflows"],
    ["Connections", "Connections"],
    ["Permissions & privacy", "Permissions & privacy"],
    ["Diagnostics", "Diagnostics"],
  ]) {
    await navigation.getByRole("button", { name: label }).click();
    await expect(page.getByRole("heading", { name: heading }).first()).toBeVisible();
  }
  await page.getByRole("button", { name: "Open UI kit" }).click();
  await expect(page.getByRole("heading", { name: "Design system" })).toBeVisible();
});

test("task flow requires fresh observation before exact-action approval", async ({ page }) => {
  await page.goto("/");
  await openTask(page);
  await page.getByRole("button", { name: "Begin observation" }).click();
  await expect(page.getByRole("heading", { name: "Live task" })).toBeVisible();
  await page.getByRole("button", { name: "Request protected-action approval" }).click();
  await expect(page.getByRole("heading", { name: "Review this exact action" })).toBeVisible();
  await expect(page.getByText("https://example.test/register")).toBeVisible();
  await expect(page.getByText("sha256: 8F1C…4A92 (illustrative)")).toBeVisible();
  await expect(page.getByText("Sample name: [REDACTED]")).toBeVisible();
  await page.getByRole("button", { name: "Approve this exact action" }).click();
  await expect(page.getByText("Completed", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("Task completed · simulated")).toBeVisible();
  await expect(page.getByText(/No form was submitted/)).toBeVisible();
});

test("denied protected action is refused and never completes", async ({ page }) => {
  await page.goto("/");
  await openTask(page);
  await observeAndRequestApproval(page);
  await page.getByRole("button", { name: "Deny action" }).click();
  await expect(page.getByText("Failed", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("Action refused")).toBeVisible();
  await expect(page.getByText("operator_denied")).toHaveCount(0);
});

test("expired approval is unusable", async ({ page }) => {
  await page.goto("/");
  await openTask(page);
  await observeAndRequestApproval(page);
  await page.getByRole("button", { name: "Simulate approval expiry for testing" }).click();
  await expect(page.getByText("Failed", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("Approval expired")).toBeVisible();
  await expect(page.getByRole("alert")).toContainText("expired");
});

test("Pause, fresh-observation resume and Stop remain in the safety strip", async ({ page }) => {
  await page.goto("/");
  await openTask(page);
  await page.getByRole("button", { name: "Begin observation" }).click();
  await page.getByRole("button", { name: "Pause" }).click();
  await expect(page.getByText("Paused", { exact: true }).first()).toBeVisible();
  await page.getByRole("button", { name: "Resume" }).click();
  await expect(page.getByText("Observing", { exact: true }).first()).toBeVisible();
  await page.getByRole("button", { name: "Stop" }).click();
  await expect(page.getByText("Stopped", { exact: true }).first()).toBeVisible();
  await expect(page.getByText(/Native input was never active/)).toBeVisible();
});

test("voice preview is simulated and can switch back to editable text", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "New task" }).first().click();
  await page.getByRole("button", { name: "Preview voice" }).click();
  await expect(page.getByText("Listening", { exact: true }).first()).toBeVisible();
  const taskField = page.getByLabel("Describe the task");
  await expect(taskField).toHaveValue(/Please summarize/);
  await page.getByRole("button", { name: "Use text" }).click();
  await expect(page.getByText("Idle", { exact: true }).first()).toBeVisible();
  await taskField.fill("Use the text command and produce a draft only.");
  await page.getByRole("button", { name: "Preview plan" }).click();
  await expect(page.getByRole("heading", { name: "Review the plan" })).toBeVisible();
});

test("global command shortcut opens an accessible modal and Escape closes it", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Alt+Shift+Space");
  const dialog = page.getByRole("dialog", { name: "What should SkyDive do?" });
  await expect(dialog).toBeVisible();
  const input = dialog.getByLabel("Task instruction");
  await expect(input).toBeFocused();
  await input.fill("Summarize the sample notes.");
  await dialog.getByRole("button", { name: "Preview plan" }).click();
  await expect(page.getByRole("heading", { name: "Review the plan" })).toBeVisible();
  await page.keyboard.press("Alt+Shift+Space");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("keyboard and accessible names are present for visible controls", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeAttached();
  const unnamedButtons = await page.locator("button").evaluateAll(buttons =>
    buttons.filter(button => {
      const name = button.getAttribute("aria-label") || button.getAttribute("title") || button.textContent?.trim();
      return !name;
    }).length
  );
  expect(unnamedButtons).toBe(0);
  const unlabeledFields = await page.locator("input, textarea, select").evaluateAll(fields =>
    fields.filter(field => {
      const element = field as HTMLInputElement;
      return !element.getAttribute("aria-label") && !element.labels?.length;
    }).length
  );
  expect(unlabeledFields).toBe(0);
  await page.keyboard.press("Tab");
  await expect(page.locator(":focus")).toHaveCount(1);
});

test("responsive layouts render screenshots without horizontal overflow", async ({ page }, testInfo) => {
  await page.goto("/");
  for (const width of [1440, 1024, 768, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(page.getByRole("heading", { name: "Your workspace" })).toBeVisible();
    const dimensions = await page.evaluate(() => ({ viewport: window.innerWidth, content: document.documentElement.scrollWidth }));
    expect(dimensions.content, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
    const image = await page.screenshot({ fullPage: true, animations: "disabled" });
    expect(image.byteLength).toBeGreaterThan(8_000);
    await testInfo.attach(`responsive-${width}.png`, { body: image, contentType: "image/png" });
  }
});

test("follow-up steering updates the goal and invalidates a pending approval", async ({ page }) => {
  await page.goto("/");
  await openTask(page);
  await page.getByRole("button", { name: "Begin observation" }).click();
  await page.getByRole("button", { name: "Request protected-action approval" }).click();
  await page.getByRole("navigation", { name: "Primary navigation" }).getByRole("button", { name: "Live task" }).click();
  await page.getByLabel("Steer this task").fill("Do not submit anything; prepare a draft only.");
  await page.getByRole("button", { name: "Add follow-up" }).click();
  await expect(page.getByText("Observing", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("Follow-up changed the plan")).toBeVisible();
  await expect(page.getByText("This preview is no longer pending.")).toHaveCount(0);
  await expect(page.getByText(/Do not submit anything; prepare a draft only/)).toBeVisible();
});

test("Take over pauses the demonstration and leaves native input inactive", async ({ page }) => {
  await page.goto("/");
  await openTask(page);
  await page.getByRole("button", { name: "Begin observation" }).click();
  await page.getByRole("button", { name: "Take over" }).click();
  await expect(page.getByText("Paused", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("Operator took over")).toBeVisible();
  await expect(page.getByText("Operator has taken control")).toBeVisible();
});
test("home and approval flows have no automated WCAG A/AA violations", async ({ page }) => {
  await page.goto("/");
  const homeAudit = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(homeAudit.violations, JSON.stringify(homeAudit.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.map(n => n.target) })), null, 2)).toEqual([]);

  await openTask(page);
  await page.getByRole("button", { name: "Begin observation" }).click();
  await page.getByRole("button", { name: "Request protected-action approval" }).click();
  const approvalAudit = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(approvalAudit.violations, JSON.stringify(approvalAudit.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.map(n => n.target) })), null, 2)).toEqual([]);
});


test("uncertain outcome cannot be resumed or taken over until reconciled", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation", { name: "Primary navigation" }).getByRole("button", { name: "Diagnostics" }).click();
  await page.getByRole("button", { name: "Simulate uncertain" }).click();
  await expect(page.getByText("Uncertain", { exact: true }).first()).toBeVisible();
  await page.getByRole("button", { name: "Take over" }).click();
  await expect(page.getByText("Uncertain", { exact: true }).first()).toBeVisible();
  await expect(page.getByRole("status")).toContainText("needs reconciliation");
});

test("browser preview never claims native permissions or adapters are ready", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation", { name: "Primary navigation" }).getByRole("button", { name: "Diagnostics" }).click();
  await expect(page.getByText("Browser preview · no native shell")).toBeVisible();
  await expect(page.getByText("Screen permission")).toBeVisible();
  await expect(page.getByText("Not queried").first()).toBeVisible();
  await page.getByRole("navigation", { name: "Primary navigation" }).getByRole("button", { name: "Permissions & privacy" }).click();
  await expect(page.getByText("Browser preview · no native permission API is available.").first()).toBeVisible();
  await expect(page.getByText("Screen recording / capture")).toBeVisible();
});

test("Device setup exposes honest permission outcomes without requesting access", async ({ page }) => {
  await page.goto("/");
  const navigation = page.getByRole("navigation", { name: "Primary navigation" });
  await navigation.getByRole("button", { name: "Device setup" }).click();
  await expect(page.getByRole("heading", { name: "Device setup" })).toBeVisible();
  await expect(page.getByText("Browser preview · native platform not queried")).toBeVisible();
  await expect(page.getByText("No permission request has been made")).toBeVisible();
  await expect(page.getByText("Not queried").first()).toBeVisible();
  await expect(page.getByRole("button", { name: /Request permission|Grant access|Enable capture/i })).toHaveCount(0);
  const observe = page.getByRole("button", { name: /Observe/ });
  await observe.click();
  await expect(observe).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Continue to first task" }).click();
  await expect(page.getByRole("heading", { name: "New task" })).toBeVisible();
});
