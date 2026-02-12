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
    readonly dropDown: Locator;
    readonly pickup: Locator;
    readonly pickupArena: Locator;

    readonly cdekPostamat: Locator;
    readonly cdekPostamatChoose: Locator;
    readonly cdekPostamatpoint: Locator;
    readonly cdekPvzChange: Locator;

    readonly postCourier: Locator;
    readonly proceedButton: Locator;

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

        this.cdekPvzChange=page.locator('[id="SDEK__btn_pvz"]')
        this.cdekPvz = page.locator('//label[.//*[@id=\'ID_DELIVERY_ID_89\']]')
        this.cdekPvzChoose = page.locator('//a[@href=\'javascript:void(0);\']');
        this.cdekPvzpoint = page.locator('//*[@id=\'PVZ_IVN10\']');
        this.cdekPvzpButton = page.locator('//*[@id=\'SDEK_button\']');

        this.sityVisible = page.locator('input.bx-ui-sls-fake[placeholder="Введите город ..."]');
        this.sityClear = page.locator('div.dropdown-block:has(input[name="ORDER_PROP_26"]) div.bx-ui-sls-clear');
        this.pickup = page.locator('//label[.//*[@id=\"ID_DELIVERY_ID_103"\]]');
        this.pickupArena = page.locator('//label[.//*[@id=\"ID_DELIVERY_ID_118"\]]');

        this.cdekPostamat = page.locator('//label[.//*[@id=\'ID_DELIVERY_ID_90\']]')
        this.cdekPostamatChoose = page.locator('//a[@class=\'SDEK_selectPVZ\']');
        this.cdekPostamatpoint = page.locator('//*[@id=\'PVZ_IVN30\']');

        this.postCourier = page.locator('//label[.//*[@id=\'ID_DELIVERY_ID_108\']]');
        this.proceedButton = page.getByRole('button', { name: 'Перейти к оформлению' });
        this.dropDown = page.locator('//div[@class="dropdown-item bx-ui-sls-variant bx-ui-sls-variant-active"]');


    }

    async CdekCourier () {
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

        // после выбора точки доставки, ожидаем появление кнопки сменить
        await expect(this.cdekPvzChange).toBeVisible()

        // await expect(this.page.getByText('ул. Лежневская, 164')).toBeVisible()
        await this.proceedPayment.click()
    }

    async CdekPostamat () {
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

        await expect(this.page.getByText('ул. Богдана Хмельницкого, 17')).toBeVisible();

        await this.proceedPayment.click();
    }
    async PostCourier () {
        await this.postCourier.click()
        await expect(this.page.getByText('Обработка заказа')).toBeVisible()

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

    async Pickup () {
        await this.page.goto('https://shop.hawk.ru/catalog/heritage_collection/sviter_khokkeynyy_igrovoy_klassicheskiy_retro_93/');
        await expect(this.page).toHaveURL('https://shop.hawk.ru/catalog/heritage_collection/sviter_khokkeynyy_igrovoy_klassicheskiy_retro_93/');
        await this.buy.click();
        await expect(this.modal).toBeVisible();
        await this.placeOrder.click();
        await expect(this.page).toHaveURL('https://shop.hawk.ru/personal/cart/');

        await this.proceedButton.click();

        await expect(this.page).toHaveURL('https://shop.hawk.ru/personal/order/');
        await this.page.waitForTimeout(6000);

        await expect(this.sityVisible).toBeVisible();
        await this.sityClear.click();
        await this.sityVisible.fill('Омск');
        await this.sityVisible.waitFor({ state: 'visible' });

        await this.dropDown.waitFor({ state: 'visible' });
        await this.dropDown.click()

        await this.pickup.waitFor({state: 'visible'});
        await this.pickup.click();

        //Введите адрес и контактные данные
        await this.name.fill('Тест')
        await this.Surname.fill('Тестов')
        await this.phoneNumber.fill('9999999999')
        await this.email.fill('test@mail.ru')
        await this.proceedPayment.click()
    }
    async Pickup_arena () {
        await this.page.goto('https://shop.hawk.ru/catalog/heritage_collection/sviter_khokkeynyy_igrovoy_klassicheskiy_retro_93/');
        await expect(this.page).toHaveURL('https://shop.hawk.ru/catalog/heritage_collection/sviter_khokkeynyy_igrovoy_klassicheskiy_retro_93/');
        await this.buy.click();
        await expect(this.modal).toBeVisible();
        await this.placeOrder.click();
        await expect(this.page).toHaveURL('https://shop.hawk.ru/personal/cart/');

        await this.applyWithoutDiscounts.click();

        await expect(this.page).toHaveURL('https://shop.hawk.ru/personal/order/');
        await this.page.waitForTimeout(6000);

        await expect(this.sityVisible).toBeVisible();
        await this.sityClear.click();
        await this.sityVisible.fill('Омск');
        await this.sityVisible.waitFor({ state: 'visible' });

        await this.dropDown.waitFor({ state: 'visible' });
        await this.dropDown.click()

        await this.pickupArena.waitFor({state: 'visible'});
        await this.pickupArena.click();

        //Введите адрес и контактные данные
        await this.name.fill('Тест')
        await this.Surname.fill('Тестов')
        await this.phoneNumber.fill('9999999999')
        await this.email.fill('test@mail.ru')
        await this.proceedPayment.click()
    }
    async CourierIndex() {
        // Заполняем все КРОМЕ индекса
        await this.street.fill('Тестовая')
        await this.house.fill('15')
        await this.flat.fill('99')
        await this.name.fill('Тест')
        await this.Surname.fill('Тестов')
        await this.phoneNumber.fill('9999999999')
        await this.email.fill('test@mail.ru')

        await this.proceedPayment.click()
        await expect(this.page).toHaveURL('https://shop.hawk.ru/personal/order/')
        //Проверяем, что поле индекс пустое
        const indexValue = await this.index.inputValue()
        expect(indexValue).toBe('')
    }
    async CourierStreet() {
        // Заполняем все КРОМЕ улицы
        await this.index.fill('123456')
        await this.house.fill('15')
        await this.flat.fill('99')
        await this.name.fill('Тест')
        await this.Surname.fill('Тестов')
        await this.phoneNumber.fill('9999999999')
        await this.email.fill('test@mail.ru')

        await this.proceedPayment.click()
        await expect(this.page).toHaveURL('https://shop.hawk.ru/personal/order/')
        //Проверяем, что поле улица пустая
        const streetValue = await this.street.inputValue()
        expect(streetValue).toBe('')
    }
    async CourierHouse() {
        // Заполняем все КРОМЕ дома
        await this.index.fill('123456')
        await this.street.fill('Тестовая')
        await this.flat.fill('99')
        await this.name.fill('Тест')
        await this.Surname.fill('Тестов')
        await this.phoneNumber.fill('9999999999')
        await this.email.fill('test@mail.ru')

        await this.proceedPayment.click()
        await expect(this.page).toHaveURL('https://shop.hawk.ru/personal/order/')
        //Проверяем, что поле дом пустое
        const houseValue = await this.house.inputValue()
        expect(houseValue).toBe('')
    }
    async CdekFlat () {
        // Заполняем все КРОМЕ квартиры
        await this.index.fill('123456')
        await this.street.fill('Тестовая')
        await this.house.fill('15')
        await this.name.fill('Тест')
        await this.Surname.fill('Тестов')
        await this.phoneNumber.fill('9999999999')
        await this.email.fill('test@mail.ru')
        await this.proceedPayment.click()
        await expect(this.page).toHaveURL('https://shop.hawk.ru/personal/order/')
        //Проверяем, что поле квартира пустая
        const flatValue = await this.flat.inputValue()
        expect(flatValue).toBe('')
    }
    async CdekName () {
        // Заполняем все КРОМЕ имени
        await this.index.fill('123456')
        await this.street.fill('Тестовая')
        await this.flat.fill('99')
        await this.house.fill('15')

        await this.Surname.fill('Тестов')
        await this.phoneNumber.fill('9999999999')
        await this.email.fill('test@mail.ru')
        await this.proceedPayment.click()
        await expect(this.page).toHaveURL('https://shop.hawk.ru/personal/order/')
        //Проверяем, что поле имя пустое
        const nameValue = await this.name.inputValue()
        expect(nameValue).toBe('')
    }
    async CdekSurname () {
        // Заполняем все КРОМЕ фамилии
        await this.index.fill('123456')
        await this.street.fill('Тестовая')
        await this.flat.fill('99')
        await this.house.fill('15')
        await this.name.fill('Тест')

        await this.phoneNumber.fill('9999999999')
        await this.email.fill('test@mail.ru')
        await this.proceedPayment.click()
        await expect(this.page).toHaveURL('https://shop.hawk.ru/personal/order/')
        //Проверяем, что поле фамилия пустое
        const SurnameValue = await this.Surname.inputValue()
        expect(SurnameValue).toBe('')
    }
    async CdekPhoneNumber () {
        // Заполняем все КРОМЕ телефона
        await this.index.fill('123456')
        await this.street.fill('Тестовая')
        await this.flat.fill('99')
        await this.house.fill('15')
        await this.name.fill('Тест')
        await this.Surname.fill('Тестов')

        await this.email.fill('test@mail.ru')
        await this.proceedPayment.click()
        await expect(this.page).toHaveURL('https://shop.hawk.ru/personal/order/')
        //Проверяем, что поле телефон пустое
        const phoneNumberValue = await this.phoneNumber.inputValue()
        expect(phoneNumberValue).toBe('')
    }
    async CdekEmail () {
        // Заполняем все КРОМЕ почты
        await this.index.fill('123456')
        await this.street.fill('Тестовая')
        await this.flat.fill('99')
        await this.house.fill('15')
        await this.name.fill('Тест')
        await this.Surname.fill('Тестов')
        await this.phoneNumber.fill('9999999999')

        await this.proceedPayment.click()
        await expect(this.page).toHaveURL('https://shop.hawk.ru/personal/order/')
        //Проверяем, что поле почта пустое
        const emailValue = await this.email.inputValue()
        expect(emailValue).toBe('')
    }




}