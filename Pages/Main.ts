import { Locator, Page, expect } from '@playwright/test';

export class Main {
    readonly page: Page;
    readonly catalog: Locator;
    readonly serch: Locator;
    readonly clothes: Locator;
    readonly certificate: Locator;
    readonly certificateTxt: Locator;
    readonly certificateClose: Locator;
    readonly favourites: Locator;
    readonly cart: Locator;
    readonly enter: Locator;
    readonly youEmail: Locator;
    readonly pass: Locator;
    readonly enterButton: Locator;
    readonly forgotYourPassword: Locator;
    readonly registration: Locator;
    readonly closePopUp: Locator;
    // Локаторы для внешних ссылок
    readonly hawkLink: Locator;
    readonly yastrebLink: Locator;
    readonly gdriveLink: Locator;
    readonly academyLink: Locator;
    readonly ticketsLink: Locator;
    readonly helpLink: Locator;
    readonly deliveryLink: Locator;
    readonly contactsLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.catalog = page.locator('//div[@class="catalog-button js-burger-button"]')
        this.serch = page.locator('//input[@type="search"]')
        this.clothes = page.locator('//a[@data-href="/catalog/clothes/"]')
        this.certificate = page.locator('//span[@class="header-links__icon sert_icon"]')
        this.certificateTxt = page.getByText('Обращаем Ваше внимание, что применение подарочного сертификата доступно только в интернет-магазине. Продолжить покупку?')
        this.certificateClose = page.locator('a[class*=\'style\']')
        this.favourites = page.locator('//span[@class="header-links__icon favorite_icon"]')
        this.cart = page.locator('//div[@class="header__top"] //a[contains(@href,"/personal/cart/")]')
        this.enter = page.locator('//div[@class="header-buttons__user-button header-login js-fancybox profileDesctop"]')

        this.youEmail = page.locator('//input[@class="input input_big login_hawk"]')
        this.pass = page.locator('//input[@class="input input_big pass_hawk"]')
        this.enterButton = page.locator('//button[@class="button button_size_huge auth_hawk"]')
        this.forgotYourPassword = page.locator('//a[@class="login__link js-inner-fancybox"]')
        this.registration = page.locator('//a[@href="#popup-register"]')
        this.closePopUp = page.locator('svg[class^=\'login\']')
        // Локаторы для внешних ссылок
        this.hawkLink = page.locator('//div[@class="header__top_line"]//a[contains(@href,"https://www.hawk.ru/")]');
        this.yastrebLink = page.locator('//div[@class="header__top_line"]//a[contains(@href,"http://mhl.hawk.ru/")]');
        this.gdriveLink = page.locator('//div[@class="header__top_line"]//a[contains(@href,"https://gdrive-arena.ru/")]');
        this.academyLink = page.locator('//div[@class="header__top_line"]//a[contains(@href,"https://academy.hawk.ru/")]');
        this.ticketsLink = page.locator('//div[@class="header__top_line"]//a[contains(@href,"https://tickets.hawk.ru/")]');
        this.helpLink = page.locator('//div[@class="header__top_line"]//a[contains(@href,"https://feedback.hawk.ru/#shop")]');
        this.deliveryLink = page.locator('//div[@class="header__top_line"]//a[contains(@href,"/delivery/")]');
        this.contactsLink = page.locator('//div[@class="header__top_line"]//a[contains(@href,"/contacts/")]');
    }
    async header () {
        await expect(this.catalog).toBeVisible()
        await expect(this.certificate).toBeVisible()
        await expect(this.favourites).toBeVisible()
        await expect(this.serch).toBeVisible()


        await this.catalog.click();
        await expect(this.clothes).toBeVisible()

        await this.certificate.click()
        await expect(this.certificateTxt).toBeVisible()
        await expect(this.certificateClose).toBeVisible()
        await this.certificateClose.click()

        await this.favourites.click()
        await expect(this.page).toHaveURL('https://shop.hawk.ru/deferred/')
        await expect(this.page).toHaveTitle(/Избранное  | Официальный интернет-магазин ХК «Авангард»/)

        await this.cart.click()
        await expect(this.page).toHaveURL('https://shop.hawk.ru/personal/cart/')
        await expect(this.page).toHaveTitle(/Корзина  | Официальный интернет-магазин ХК «Авангард»/)

        await this.enter.click()
        await expect(this.page.getByText('Для того, чтобы сделать заказ вам необходимо авторизоваться или зарегистрироваться на сайте')).toBeVisible()
        await expect(this.youEmail).toBeVisible()
        await expect(this.pass).toBeVisible()
        await expect(this.enterButton).toBeVisible()
        await expect(this.forgotYourPassword).toBeVisible()
        await expect(this.registration).toBeVisible()
        await expect(this.closePopUp).toBeVisible()
        await this.closePopUp.click()
        await expect(this.certificate).toBeVisible()
    }
    async checkExternalLinks() {
        const links = [
            { name: 'Hawk.ru', locator: this.hawkLink, expectedUrl: 'https://hawk.ru/' },
            { name: 'Ястребы', locator: this.yastrebLink, expectedUrl: 'https://mhl.hawk.ru/' },
            { name: 'G-Drive Арена', locator: this.gdriveLink, expectedUrl: 'https://gdrive-arena.ru/' },
            { name: 'Академия', locator: this.academyLink, expectedUrl: 'https://academy.hawk.ru/' },
            { name: 'Билеты', locator: this.ticketsLink, expectedUrl: 'https://tickets.hawk.ru/' },
            { name: 'Помощь', locator: this.helpLink, expectedUrl: 'https://feedback.hawk.ru/#shop' },
            { name: 'Доставка', locator: this.deliveryLink, expectedUrl: /\/delivery\// },
            { name: 'Контакты', locator: this.contactsLink, expectedUrl: /\/contacts\// }
        ];
        for (const link of links) {
            await expect(link.locator).toBeVisible();
            const newPagePromise = this.page.context().waitForEvent('page');
            await link.locator.click();
            const newPage = await newPagePromise;
            await newPage.waitForLoadState('domcontentloaded');
            await expect(newPage).toHaveURL(link.expectedUrl);
            await newPage.close();
        }
    }
}