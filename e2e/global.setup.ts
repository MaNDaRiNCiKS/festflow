import { clerkSetup } from "@clerk/testing/playwright";
import { test as setup } from "@playwright/test";

// Clerk testing tokens let Playwright bypass bot protection. Needs CLERK_PUBLISHABLE_KEY + CLERK_SECRET_KEY.
setup("clerk", async () => {
  if (process.env.CLERK_SECRET_KEY) await clerkSetup();
});
