// helpers/yourCity.ts
import {expect} from "@playwright/test";

export async function city(page) {
    await page.goto('https://shop.hawk.ru/');
    const cityYes = page.locator('.but-yes');
    await expect(cityYes).toBeVisible();
    await cityYes.click();
}
