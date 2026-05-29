import { expect, test } from "@playwright/test";

test.describe("Kanban board", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("shows five columns and seeded cards", async ({ page }) => {
    await expect(page.getByTestId("kanban-board")).toBeVisible();
    await expect(page.getByTestId("column-col-1")).toBeVisible();
    await expect(page.getByTestId("column-col-5")).toBeVisible();
    await expect(page.getByText("Research competitors")).toBeVisible();
    await expect(page.getByText("Ship MVP")).toBeVisible();
  });

  test("renames a column", async ({ page }) => {
    const input = page.getByTestId("column-title-col-1");
    await input.fill("Ideas");
    await input.blur();
    await expect(input).toHaveValue("Ideas");
  });

  test("adds a card to a column", async ({ page }) => {
    await page.getByTestId("add-card-toggle-col-4").click();
    await page.getByTestId("add-card-title-col-4").fill("E2E card");
    await page.getByTestId("add-card-details-col-4").fill("Added by Playwright");
    await page.getByTestId("add-card-submit-col-4").click();
    await expect(page.getByText("E2E card")).toBeVisible();
    await expect(page.getByText("Added by Playwright")).toBeVisible();
  });

  test("deletes a card", async ({ page }) => {
    await page.getByTestId("delete-card-card-1").click();
    await expect(page.getByText("Research competitors")).not.toBeVisible();
  });

  test("drags a card to another column", async ({ page }) => {
    const card = page.getByTestId("card-card-3");
    const targetColumn = page.getByTestId("column-col-4");

    const cardBox = await card.boundingBox();
    const columnBox = await targetColumn.boundingBox();
    if (!cardBox || !columnBox) {
      throw new Error("Could not measure drag targets");
    }

    await page.mouse.move(
      cardBox.x + cardBox.width / 2,
      cardBox.y + cardBox.height / 2,
    );
    await page.mouse.down();
    await page.mouse.move(
      columnBox.x + columnBox.width / 2,
      columnBox.y + columnBox.height / 2,
      { steps: 12 },
    );
    await page.mouse.up();

    await expect(
      page.getByTestId("column-col-4").getByText("Set up design tokens"),
    ).toBeVisible();
  });
});
