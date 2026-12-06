import { expect, test } from "@playwright/test";

test.describe("Cadence Kanban Board", () => {
  test("renders five columns with dummy data and no console errors", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    await page.goto("/");

    await expect(page.getByRole("heading", { name: "Cadence" })).toBeVisible();
    for (const title of [
      "Backlog",
      "To Do",
      "In Progress",
      "In Review",
      "Done",
    ]) {
      await expect(page.getByRole("button", { name: title })).toBeVisible();
    }

    await expect(
      page.getByText("Define Q2 API rate limiting tiers")
    ).toBeVisible();
    await expect(page.getByText("Maya Lin").first()).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("renames a column inline and supports Escape to cancel", async ({
    page,
  }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "Backlog" }).click();
    const input = page.getByLabel("Rename column Backlog");
    await input.fill("Discovery");
    await input.press("Enter");

    await expect(page.getByRole("button", { name: "Discovery" })).toBeVisible();

    await page.getByRole("button", { name: "Discovery" }).click();
    const cancelInput = page.getByLabel("Rename column Discovery");
    await cancelInput.fill("Should Revert");
    await cancelInput.press("Escape");

    await expect(page.getByRole("button", { name: "Discovery" })).toBeVisible();
    await expect(page.getByText("Should Revert")).not.toBeVisible();
  });

  test("adds and deletes a card with title, details, and assignee", async ({
    page,
  }) => {
    await page.goto("/");

    const todoColumn = page.getByTestId("kanban-column-col-todo");
    await todoColumn.getByRole("button", { name: "Add card" }).click();

    await todoColumn.getByLabel("Card title").fill("Integrate OAuth SSO");
    await todoColumn
      .getByLabel("Card details")
      .fill("Support SAML and OIDC workspace login.");
    await todoColumn.getByLabel("Responsible person").fill("Jordan Hayes");
    await todoColumn.getByRole("button", { name: "Save card" }).click();

    await expect(todoColumn.getByText("Integrate OAuth SSO")).toBeVisible();
    await expect(todoColumn.getByText("Jordan Hayes")).toBeVisible();

    const deleteBtn = todoColumn.getByRole("button", {
      name: "Delete Integrate OAuth SSO",
    });
    await deleteBtn.click({ force: true });

    await expect(
      todoColumn.getByText("Integrate OAuth SSO")
    ).not.toBeVisible();
  });

  test("drags and drops a card across columns", async ({ page }) => {
    await page.goto("/");

    const backlog = page.getByTestId("kanban-column-col-backlog");
    const inProgress = page.getByTestId("kanban-column-col-in-progress");
    const dragHandle = backlog.getByRole("button", {
      name: "Drag Define Q2 API rate limiting tiers",
    });

    const sourceBox = await dragHandle.boundingBox();
    const targetBox = await inProgress.boundingBox();
    expect(sourceBox).not.toBeNull();
    expect(targetBox).not.toBeNull();

    await page.mouse.move(
      sourceBox!.x + sourceBox!.width / 2,
      sourceBox!.y + sourceBox!.height / 2
    );
    await page.mouse.down();
    await page.mouse.move(
      targetBox!.x + targetBox!.width / 2,
      targetBox!.y + targetBox!.height / 2,
      { steps: 15 }
    );
    await page.mouse.up();

    await expect(
      inProgress.getByText("Define Q2 API rate limiting tiers")
    ).toBeVisible();
    await expect(
      backlog.getByText("Define Q2 API rate limiting tiers")
    ).not.toBeVisible();
  });

  test("toggles between Day and Night modes", async ({ page }) => {
    await page.goto("/");

    const html = page.locator("html");
    await expect(html).not.toHaveClass(/dark/);

    await page.getByRole("button", { name: "Switch to night mode" }).click();
    await expect(html).toHaveClass(/dark/);

    await page.getByRole("button", { name: "Switch to day mode" }).click();
    await expect(html).not.toHaveClass(/dark/);
  });
});
