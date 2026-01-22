import { test, expect } from '@playwright/test';
const stage = 'https://shop-stage.hawk.ru/';
const prod = 'https://shop.hawk.ru/';

test('hhwk site is open', async ({ page }) => {
    await page.goto(prod);
    await expect(page).toHaveTitle(/Официальный интернет-магазин ХК «Авангард»/)
    await expect(page).toHaveURL(/shop.hawk.ru/)
    const enter = page.locator('//div[contains(@class, \'header-buttons__user-button\')]//span[text()=\'Войти\']');

    const popUp = page.getByText('Продолжая пользоваться сайтом, вы соглашаетесь на');
    await expect(popUp).toBeVisible();
    const popUpok = page.locator('#nca-cookiesaccept-line-accept-btn');
    await popUpok.click();

    await enter.click();

    const email = page.locator('//input[contains(@class, \'login_hawk\')]');
    const password = page.locator('//input[@class=\'input input_big pass_hawk\']');
    const enterPopUp = page.locator('//div[@class="login__button"]');
    const forgotPassword = page.locator('//div[@class="login__button"]');
    const registration = page.locator('//a[@href="#popup-register"]');
    await expect(email).toBeVisible()
    await expect(password).toBeVisible()
    await expect(enterPopUp).toBeVisible()
    await expect(forgotPassword).toBeVisible()
    await expect(registration).toBeVisible()

    await email.fill('an@artwot.ru');
    await password.fill('Artwot123Shop!');
    await enterPopUp.click()
    // Ждем закрытия попапа
    await page.locator('#popup-login').waitFor({ state: 'hidden' });
    // Даем время на обновление страницы
    await page.waitForTimeout(2000);
    // Проверяем, что больше не отображается кнопка войти
    await page.locator('//div[contains(@class, \'header-buttons__user-button\')]//span[text()=\'Войти\']').waitFor({ state: 'detached' });
});

