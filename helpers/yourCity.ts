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

export async function city_ivanovo(page) {
    await page.goto('https://shop.hawk.ru/');
    const cityOther = page.locator('.but-no');
    const modal = page.locator('//button[@id="nca-cookiesaccept-line-accept-btn"]')
    await expect(cityOther).toBeVisible();
    await expect(modal).toBeVisible();
    await cityOther.click();
    await modal.click();
    const chooseCity = page.locator('[placeholder="Выбрать город"]');
    await expect(chooseCity).toBeVisible();
    await chooseCity.click();
    await chooseCity.fill('Иваново');
    const yourCity = page.locator('//div[@class="results-block"]/div[text()="Иваново"]');
    await expect(yourCity).toBeVisible();
    await yourCity.click();
    const chooseBtn = page.locator('button.geo-chosing-button');
    await expect(chooseBtn).toBeVisible();
    await chooseBtn.click();
}