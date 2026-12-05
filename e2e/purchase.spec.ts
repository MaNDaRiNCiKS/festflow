import { clerk, setupClerkTestingToken } from "@clerk/testing/playwright";
import { expect, test } from "@playwright/test";

// Full purchase needs a real Clerk dev instance and a test user:
//   CLERK_PUBLISHABLE_KEY, CLERK_SECRET_KEY, E2E_CLERK_USER_EMAIL, E2E_CLERK_USER_PASSWORD
const email = process.env.E2E_CLERK_USER_EMAIL;
const password = process.env.E2E_CLERK_USER_PASSWORD;
test.skip(!email || !password || !process.env.CLERK_SECRET_KEY, "Clerk test user is not configured");

test("вибір VIP-місця → демо-оплата → QR-квиток у профілі", async ({ page, isMobile }) => {
  // Desktop and mobile run in parallel on the same seats: give each its own row.
  const seat = isMobile ? "t-vip:E12" : "t-vip:E11";

  await setupClerkTestingToken({ page });
  await page.goto("/");
  await clerk.signIn({ page, signInParams: { strategy: "password", identifier: email!, password: password! } });

  await page.goto("/festival/primavera-sound-2027");
  await page.getByRole("button", { name: isMobile ? "Купити" : "Обрати місця та купити", exact: true }).click();
  const dialog = page.getByRole("dialog");

  const seatEl = dialog.locator(`[data-seat="${seat}"]`);
  await seatEl.scrollIntoViewIfNeeded();
  // A previous run may have left this seat sold to the same user — release it by cancelling below.
  await seatEl.click();
  await expect(seatEl).toHaveAttribute("data-state", "mine");
  await expect(dialog.getByTestId("hold-timer")).toBeVisible();

  await dialog.getByRole("button", { name: "Далі" }).click();
  await dialog.getByLabel(/Ім'я та прізвище/).fill("Тест Покупець");
  await dialog.getByRole("button", { name: "До оплати" }).click();
  await dialog.getByRole("button", { name: /Сплатити/ }).click();
  await expect(dialog.getByRole("heading", { name: "Оплата пройшла!" })).toBeVisible({ timeout: 15_000 });

  await dialog.getByRole("link", { name: "Мої квитки" }).click();
  const order = page.getByTestId("order-card").first();
  await expect(order).toContainText("Primavera Sound");
  await order.getByRole("button", { name: /VIP Tribune/ }).click();
  await expect(page.getByRole("dialog").locator("svg").first()).toBeVisible(); // QR

  // Clean up so the seat is free for the next run.
  await page.keyboard.press("Escape");
  await order.getByRole("button", { name: "Скасувати" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Скасувати замовлення" }).click();
  await expect(order.getByText("Скасовано")).toBeVisible();
});
