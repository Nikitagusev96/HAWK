import { Locator, Page, expect } from '@playwright/test';

export class Buyproduckt {
    readonly page: Page;
    readonly buy: Locator;
    readonly modal: Locator;
    readonly placeOrder: Locator;
    readonly applyWithoutDiscounts: Locator;
    readonly cdekCourier: Locator;
    //Введите адрес и контактные данные
    readonly index: Locator;
    readonly street: Locator;
    readonly house: Locator;
    readonly flat: Locator;
    readonly name: Locator;
    readonly Surname: Locator;
    readonly phoneNumber: Locator;
    readonly email: Locator;
    readonly proceedPayment: Locator;
    readonly cdekPvz: Locator;
    readonly cdekPvzChoose: Locator;
    readonly cdekPvzpoint: Locator;
    readonly cdekPvzpButton: Locator;
    readonly sityVisible: Locator;
    readonly sityClear: Locator;
    readonly cdekPostamat: Locator;
    readonly cdekPostamatChoose: Locator;
    readonly cdekPostamatpoint: Locator;

    constructor(page: Page) {
        this.page = page;
        this.buy = page.locator('//a[@href="#popup-cart"]')
        this.modal = page.getByText('Товар добавлен в корзину')
        this.placeOrder = page.locator('//a[@class="button button_size_big button_font-size_18 popup-cart__button"]')
        this.applyWithoutDiscounts = page.getByRole('button', { name: 'Оформить без скидок' });
        this.cdekCourier = page.getByText('СДЭК (Курьер)')
        //Введите адрес и контактные данные
        this.index = page.locator('//input[@placeholder="Индекс"]')
        this.street = page.locator('//input[@placeholder="Улица"]')
        this.house = page.locator('//input[@placeholder="Дом"]')
        this.flat = page.locator('//input[@placeholder="Квартира"]')

        this.name = page.locator('//input[@placeholder="Ваше имя"]')
        this.Surname = page.locator('//input[@placeholder="Ваша фамилия"]')
        this.phoneNumber = page.locator('//input[@placeholder="912 345-67-89"]')
        this.email = page.locator('//input[@placeholder="Введите почту"]')
        this.proceedPayment = page.getByRole('link', { name: 'Перейти к оплате' });

        this.cdekPvz = page.locator('//label[.//*[@id=\'ID_DELIVERY_ID_89\']]')
        this.cdekPvzChoose = page.locator('//a[@href=\'javascript:void(0);\']');
        this.cdekPvzpoint = page.locator('//*[@id=\'PVZ_IVN10\']');
        this.cdekPvzpButton = page.locator('//*[@id=\'SDEK_button\']');

        this.sityVisible = page.locator('input.bx-ui-sls-fake[placeholder="Введите город ..."]');
        this.sityClear = page.locator('div.dropdown-block:has(input[name="ORDER_PROP_26"]) div.bx-ui-sls-clear');

        this.cdekPostamat = page.locator('//label[.//*[@id=\'ID_DELIVERY_ID_90\']]')
        this.cdekPostamatChoose = page.locator('//a[@class=\'SDEK_selectPVZ\']');
        this.cdekPostamatpoint = page.locator('//*[@id=\'PVZ_IVN17\']');

    }

    async CdekCourier () {
        await this.page.goto('https://shop.hawk.ru/catalog/do_1000/upakovka_29_29_10_uk01991/')
        await expect(this.page).toHaveURL('https://shop.hawk.ru/catalog/do_1000/upakovka_29_29_10_uk01991/')
        await this.buy.click()
        await expect(this.modal).toBeVisible()
        await this.placeOrder.click()
        await expect(this.page).toHaveURL('https://shop.hawk.ru/personal/cart/')
        await this.applyWithoutDiscounts.click()
        await expect(this.page).toHaveURL('https://shop.hawk.ru/personal/order/')
        await this.page.waitForTimeout(6000);

        //Введите адрес и контактные данные
        await this.index.fill('123456')
        await this.street.fill('Тестовая')
        await this.house.fill('15')
        await this.flat.fill('99')
        await this.name.fill('Тест')
        await this.Surname.fill('Тестов')
        await this.phoneNumber.fill('9999999999')
        await this.email.fill('test@mail.ru')
        await this.proceedPayment.click()
    }
    async CdekPvz () {
        await this.page.goto('https://shop.hawk.ru/catalog/do_1000/upakovka_29_29_10_uk01991/')
        await expect(this.page).toHaveURL('https://shop.hawk.ru/catalog/do_1000/upakovka_29_29_10_uk01991/')
        await this.buy.click()
        await expect(this.modal).toBeVisible()
        await this.placeOrder.click()
        await expect(this.page).toHaveURL('https://shop.hawk.ru/personal/cart/')
        await this.applyWithoutDiscounts.click()
        await expect(this.page).toHaveURL('https://shop.hawk.ru/personal/order/')
        // Используйте waitForLoadState вместо waitForTimeout
        await this.page.waitForLoadState('networkidle');

        //Введите адрес и контактные данные
        await this.name.fill('Тест')
        await this.Surname.fill('Тестов')
        await this.phoneNumber.fill('9999999999')
        await this.email.fill('test@mail.ru')

        await this.cdekPvz.click()

        await this.cdekPvzChoose.waitFor({ state: 'visible', timeout: 10000 });
        await this.cdekPvzChoose.click()

        await this.cdekPvzpoint.waitFor({ state: 'visible' });
        await this.cdekPvzpoint.click()

        await this.cdekPvzpButton.waitFor({ state: 'visible' });
        await this.cdekPvzpButton.click()

        await expect(this.page.getByText('ул. Лежневская, 164')).toBeVisible()
        await this.proceedPayment.click()
    }

    async CdekPostamat () {
        await this.page.goto('https://shop.hawk.ru/catalog/do_1000/upakovka_29_29_10_uk01991/');
        await expect(this.page).toHaveURL('https://shop.hawk.ru/catalog/do_1000/upakovka_29_29_10_uk01991/');
        await this.buy.click();
        await expect(this.modal).toBeVisible();
        await this.placeOrder.click();
        await expect(this.page).toHaveURL('https://shop.hawk.ru/personal/cart/');
        await this.applyWithoutDiscounts.click();
        await expect(this.page).toHaveURL('https://shop.hawk.ru/personal/order/');

        // Используйте waitForLoadState вместо waitForTimeout
        await this.page.waitForLoadState('networkidle');

        // Введите адрес и контактные данные
        await this.name.fill('Тест');
        await this.Surname.fill('Тестов');
        await this.phoneNumber.fill('9999999999');
        await this.email.fill('test@mail.ru');

        await this.cdekPostamat.click();

        // Ждем появления элемента
        await this.cdekPostamatChoose.waitFor({ state: 'visible', timeout: 10000 });
        await this.cdekPostamatChoose.click();

        await this.cdekPostamatpoint.waitFor({ state: 'visible' });
        await this.cdekPostamatpoint.click();

        await this.cdekPvzpButton.waitFor({ state: 'visible' });
        await this.cdekPvzpButton.click();

        await expect(this.page.getByText('проспект Текстильщиков, 3Б')).toBeVisible();

        await this.proceedPayment.click();
    }

}