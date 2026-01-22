import {expect} from "@playwright/test";

export async function buyContent(page) {
    const buy = page.locator('//a[@href="#popup-cart"]')
    const modal = page.getByText('Товар добавлен в корзину')
    const placeOrder = page.locator('//a[@class="button button_size_big button_font-size_18 popup-cart__button"]')
    const applyWithoutDiscounts = page.getByRole('button', { name: 'Оформить без скидок' });
    //Введите адрес и контактные данные
    const index = page.locator('//input[@placeholder="Индекс"]')
    const street = page.locator('//input[@placeholder="Улица"]')
    const house = page.locator('//input[@placeholder="Дом"]')
    const flat = page.locator('//input[@placeholder="Квартира"]')

    const name = page.locator('//input[@placeholder="Ваше имя"]')
    const Surname = page.locator('//input[@placeholder="Ваша фамилия"]')
    const phoneNumber = page.locator('//input[@placeholder="912 345-67-89"]')
    const email = page.locator('//input[@placeholder="Введите почту"]')

    await page.goto('https://shop.hawk.ru/catalog/souvenirs/podarochnye_pakety/podarochnyy_paket_500_400_120_krasn/');
    await expect(page).toHaveURL('https://shop.hawk.ru/catalog/souvenirs/podarochnye_pakety/podarochnyy_paket_500_400_120_krasn/')
    await buy.click()
    await expect(modal).toBeVisible()
    await placeOrder.click()
    await expect(page).toHaveURL('https://shop.hawk.ru/personal/cart/')
    await applyWithoutDiscounts.click()
    await expect(page).toHaveURL('https://shop.hawk.ru/personal/order/')
    await page.waitForLoadState('networkidle');

    await expect(index).toBeVisible()
    await expect(street).toBeVisible()
    await expect(house).toBeVisible()
    await expect(flat).toBeVisible()
    await expect(name).toBeVisible()
    await expect(Surname).toBeVisible()
    await expect(phoneNumber).toBeVisible()
    await expect(email).toBeVisible()
    await page.waitForTimeout(3000)
}