import { Locator, Page, expect } from '@playwright/test';

export class Main {
    readonly page: Page;
    readonly catalog: Locator;
    readonly clothes: Locator;
    readonly certificate: Locator;
    readonly certificateTxt: Locator;
    readonly certificateClose: Locator;
    readonly favourites: Locator;


    constructor(page: Page) {
        this.page = page;
        this.catalog = page.locator('//div[@class="catalog-button js-burger-button"]')
        this.clothes = page.locator('//a[@data-href="/catalog/clothes/"]')
        this.certificate = page.locator('//span[@class="header-links__icon sert_icon"]')
        this.certificateTxt = page.getByText('Обращаем Ваше внимание, что применение подарочного сертификата доступно только в интернет-магазине. Продолжить покупку?')
        this.certificateClose = page.locator('a[class*=\'style\']')
        this.favourites = page.locator('//span[@class="header-links__icon favorite_icon"]')

    }
    async header () {
        await expect(this.catalog).toBeVisible()
        await expect(this.certificate).toBeVisible()
        await expect(this.favourites).toBeVisible()


        await this.catalog.click();
        await expect(this.clothes).toBeVisible()

        await this.certificate.click()
        await expect(this.certificateTxt).toBeVisible()
        await expect(this.certificateClose).toBeVisible()
        await this.certificateClose.click()

        await this.favourites.click()
        await expect(this.page).toHaveURL('https://shop.hawk.ru/deferred/')
        await expect(this.page).toHaveTitle(/Избранное  | Официальный интернет-магазин ХК «Авангард»/)

    }
}