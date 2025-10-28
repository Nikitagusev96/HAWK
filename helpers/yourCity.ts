// helpers/yourCity.ts
import {expect} from "@playwright/test";

export async function city(page) {
    await page.goto('https://shop.hawk.ru/');
    const cityYes = page.locator('.but-yes');
    const modal = page.locator('//button[@id="nca-cookiesaccept-line-accept-btn"]')
    await expect(cityYes).toBeVisible();
    await expect(modal).toBeVisible();
    await cityYes.click();
    await modal.click();
}
