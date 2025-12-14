import {expect} from "@playwright/test";

export async function loginAn(page) {
    await page.goto('https://shop.hawk.ru/');
    const cityYes = page.locator('.but-yes');
    const modal = page.locator('//button[@id="nca-cookiesaccept-line-accept-btn"]')
    await expect(cityYes).toBeVisible();
    await expect(modal).toBeVisible();
    await cityYes.click();
    await modal.click();
    const enter = page.locator('//div[contains(@class, \'header-buttons__user-button\')]//span[text()=\'Войти\']');

    await enter.click();
    const popUp = page.getByText('Для того, чтобы сделать заказ вам необходимо авторизоваться или зарегистрироваться на сайте')
    await expect(popUp).toBeVisible()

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
}
export async function loginQa(page) {
    await page.goto('https://shop.hawk.ru/');
    const cityYes = page.locator('.but-yes');
    const modal = page.locator('//button[@id="nca-cookiesaccept-line-accept-btn"]')
    await expect(cityYes).toBeVisible();
    await expect(modal).toBeVisible();
    await cityYes.click();
    await modal.click();
    const enter = page.locator('//div[contains(@class, \'header-buttons__user-button\')]//span[text()=\'Войти\']');

    await enter.click();
    const popUp = page.getByText('Для того, чтобы сделать заказ вам необходимо авторизоваться или зарегистрироваться на сайте')
    await expect(popUp).toBeVisible()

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

    await email.fill('nikita-gusev-qa96@mail.ru');
    await password.fill('Qwerty123321');
    await enterPopUp.click()
    // Ждем закрытия попапа
    await page.locator('#popup-login').waitFor({ state: 'hidden' });
    // Даем время на обновление страницы
    await page.waitForTimeout(2000);
    // Проверяем, что больше не отображается кнопка войти
    await page.locator('//div[contains(@class, \'header-buttons__user-button\')]//span[text()=\'Войти\']').waitFor({ state: 'detached' });
}