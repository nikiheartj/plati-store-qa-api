import { test, expect } from "@playwright/test";

test("has title", async ({ request }) => {
  await request.post("");
});
