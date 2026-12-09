// CRC: crc-App.md | Test: test-App.md | R24-R29 -- render + effect + output + event + screenshot + frame + scenario + responsive + keyboard + safe-stop + conditions + tolerance
import { expect, test } from "@playwright/test";

test("motor scenario run + safe-stop + outputs + KPI + replay + responsive + keyboard + render + screenshot + no physical", async ({
  page,
}, testInfo) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Nouveau projet motor/i }).click();
  await page.getByRole("button", { name: /Lancer le scénario/i }).click();
  await expect(page.getByText(/overcurrent/i).first()).toBeVisible();
  await expect(page.getByText(/overheat/i).first()).toBeVisible();
  await expect(page.getByText(/safe-stop/i).first()).toBeVisible();
  await expect(
    page.getByText(/physicalValidation=false/i).first(),
  ).toBeVisible();
  await expect(page.getByText(/no physical action/i).first()).toBeVisible();
  await expect(page.getByText(/not certified/i).first()).toBeVisible();
  await expect(page.getByText(/3D/i).first()).toBeVisible();
  await expect(page.getByText(/4D/i).first()).toBeVisible();
  await expect(page.getByText(/peakCurrentA/i).first()).toBeVisible();
  await expect(page.getByText(/scenarioSuccess/i).first()).toBeVisible();

  const timeline = page.getByRole("slider", { name: /Timeline 4D Replay/i });
  await timeline.focus();
  await page.keyboard.press("Home");
  await expect(
    page.getByText(/safe-stop|Vitesse|Courant/i).first(),
  ).toBeVisible();
  await page.getByRole("button", { name: /Replay/i }).click();
  await page.getByRole("button", { name: /Rapport/i }).click();

  const noOverflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth <=
      document.documentElement.clientWidth + 1,
  );
  expect(noOverflow).toBe(true);
  await testInfo.attach("motor-dashboard", {
    body: await page.screenshot({ fullPage: true }),
    contentType: "image/png",
  });
});
