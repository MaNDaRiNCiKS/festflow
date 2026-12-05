import { expect, test } from "@playwright/test";

test.describe("без входу", () => {
  test("головна показує фестивалі з Convex", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: /Live music/ })).toBeVisible();
    await expect(page.getByText("Atlas Festival").first()).toBeVisible();
  });

  test("пошук у каталозі за артистом", async ({ page }) => {
    await page.goto("/catalog?q=Garrix");
    await expect(page.getByText("Tomorrowland").first()).toBeVisible();
    await expect(page.getByText("Atlas Festival")).toHaveCount(0);
  });

  test("сторінка фестивалю: схема місць і зони", async ({ page, isMobile }) => {
    await page.goto("/festival/tomorrowland-2027");
    await expect(page.getByRole("heading", { name: "Tomorrowland", level: 1 })).toBeVisible();

    await page.getByRole("button", { name: isMobile ? "Купити" : "Обрати місця та купити", exact: true }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByRole("group", { name: "Схема майданчика" })).toBeVisible();
    await expect(dialog.locator("[data-seat]")).toHaveCount(60 + 24);

    // Clicking a zone highlights its counter; general tickets need no seat.
    await dialog.getByTestId("zone-general").click();
    await expect(dialog.getByTestId("ga-t-day")).toHaveAttribute("data-active", "true");
    await dialog.getByRole("button", { name: "Більше Day Pass" }).click();
    await dialog.getByRole("button", { name: "Більше Day Pass" }).click();
    await expect(dialog.getByTestId("order-total")).toHaveText(/15\s?800/);
  });

  test("розклад: вкладка з днями та сценами", async ({ page }) => {
    await page.goto("/festival/sziget-2027");
    await page.getByRole("tab", { name: "Мій розклад" }).click();
    await expect(page.getByRole("heading", { name: /День 1/ })).toBeVisible();
    await expect(page.getByText("Main Stage").first()).toBeVisible();
  });

  test("профіль просить увійти", async ({ page }) => {
    await page.goto("/profile");
    await expect(page.getByRole("heading", { name: "Увійдіть у профіль" })).toBeVisible();
  });

  test("адмінка закрита для гостей", async ({ page }) => {
    await page.goto("/admin");
    await expect(page.getByRole("heading", { name: "Лише для організаторів" })).toBeVisible();
  });

  test("перемикач теми зберігає вибір", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    await expect(html).toHaveClass(/dark/);
    await page.getByRole("button", { name: "Перемкнути тему" }).click();
    await page.getByRole("menuitemradio", { name: "Світла" }).click();
    await expect(html).toHaveClass(/light/);
    await page.reload();
    await expect(html).toHaveClass(/light/);
  });
});

test.describe("адаптивність", () => {
  for (const path of ["/", "/catalog", "/festival/atlas-festival-2027", "/profile", "/info/cookies"]) {
    test(`без горизонтального скролу: ${path}`, async ({ page }) => {
      await page.goto(path);
      // Clerk keeps polling, so "networkidle" never comes: wait for content instead.
      await page.locator("h1").first().waitFor();
      await page.waitForTimeout(800);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(1);
    });
  }

  test("на телефоні є закріплена кнопка купівлі", async ({ page, isMobile }) => {
    test.skip(!isMobile, "лише мобільний");
    await page.goto("/festival/atlas-festival-2027");
    await expect(page.getByRole("button", { name: "Купити", exact: true })).toBeInViewport();
  });
});

test.describe("сторінки футера", () => {
  const pages = [
    ["Умови використання", "Умови використання"],
    ["Конфіденційність", "Політика конфіденційності"],
    ["Cookie", "Файли cookie"],
    ["Центр допомоги", "Центр допомоги"],
    ["Контакти", "Контакти"],
    ["Повернення квитків", "Повернення квитків"],
    ["Створити подію", "Створити подію"],
    ["Партнерська програма", "Партнерська програма"],
    ["API документація", "API документація"],
  ];
  for (const [link, heading] of pages) {
    test(`футер → ${link}`, async ({ page }) => {
      await page.goto("/");
      await page.locator("footer").getByRole("link", { name: link, exact: true }).click();
      await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
    });
  }

  test("невідома інфо-сторінка → 404", async ({ page }) => {
    await page.goto("/info/nope");
    await expect(page.getByRole("heading", { name: "Сцена опустіла." })).toBeVisible();
  });
});
