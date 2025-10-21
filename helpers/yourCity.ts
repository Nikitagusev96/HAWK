// helpers/yourCity.ts
import {expect} from "@playwright/test";

export async function city(page) {
    await page.goto('https://shop.hawk.ru/');

    // По классам или тексту - более надежно
    const cityYes = page.locator('.but-yes'); // или page.getByText('ДА')
    await expect(cityYes).toBeVisible();
    await cityYes.click();




//div[@id="bottomMenuFooterCatalog"]//a[contains(@href, "/product/rasprodazha/")]
    //div[@class="city-text"]//span[


}
