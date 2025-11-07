import { Locator, Page, expect } from '@playwright/test';

export class Main {
    readonly page: Page;
    readonly catalog: Locator;
    readonly serch: Locator;
    readonly serchIkon: Locator;
    readonly serchClear: Locator;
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
    // локаторы категории
    readonly categories: Locator;
    readonly souvenirs: Locator;
    readonly clothesСategories: Locator;
    readonly jersey: Locator;
    readonly accessories: Locator;
    readonly collections: Locator;
    //  локаторы Популярное
    readonly popular: Locator;
    readonly slaiderRight: Locator;
    readonly slaiderLeft: Locator;

    readonly footerLinks: Locator;

    constructor(page: Page) {
        this.page = page;
        this.catalog = page.locator('//div[@class="catalog-button js-burger-button"]')
        this.serch = page.locator('//input[@type="search"]')
        this.serchIkon = page.locator('//span[@class="search_btn"]')
        this.serchClear = page.locator('//span[@class="search-clear_btn"]')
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
    // далее идут локаторы категории
        this.categories = page.getByText('Категории')
        this.souvenirs = page.locator('//div[@class="main-blocks"]//div[contains(@data-href,"/catalog/souvenirs/")]')
        this.clothesСategories = page.locator('//div[@class="main-blocks"]//div[contains(@data-href,"/catalog/clothes/")]')
        this.jersey = page.locator('//div[@class="main-blocks"]//div[contains(@data-href,"/catalog/jersey/")]')
        this.accessories = page.locator('//div[@class="main-blocks"]//div[contains(@data-href,"/catalog/attributes/")]')
        this.collections = page.locator('//div[@class="main-blocks"]//div[contains(@data-href,"/catalog/?section%5B%5D=599&section%5B%5D=669&section%5B%5D=670&section%5B%5D=680&section%5B%5D=601&section%5B%5D=608&section%5B%5D=567&section%5B%5D=594&section%5B%5D=638")]')

        // далее идут локаторы Популярное
        this.popular = page.getByText('Популярное')
        this.slaiderRight = page.locator('//div[@class="swiper-button-next"][@aria-label="Next slide"][@aria-disabled="false"]')
        this.slaiderLeft = page.locator('//div[@class="swiper-button-prev"][@aria-label="Previous slide"][@aria-disabled="false"]')
        // Локатор для всех ссылок в футере
        this.footerLinks = page.locator('footer a[href]');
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
    async category () {
        await expect(this.categories).toBeVisible()
        await expect(this.souvenirs).toBeVisible()
        await expect(this.clothesСategories).toBeVisible()
        await expect(this.jersey).toBeVisible()
        await expect(this.accessories).toBeVisible()
        await expect(this.collections).toBeVisible()

        this.souvenirs.click()
        await expect(this.page).toHaveURL('https://shop.hawk.ru/catalog/souvenirs/')
        this.page.goBack()
        this.clothesСategories.click()
        await expect(this.page).toHaveURL('https://shop.hawk.ru/catalog/clothes/')
        this.page.goBack()
        this.jersey.click()
        await expect(this.page).toHaveURL('https://shop.hawk.ru/catalog/jersey/')
        this.page.goBack()
        this.accessories.click()
        await expect(this.page).toHaveURL('https://shop.hawk.ru/catalog/attributes/')
        this.page.goBack()
        this.collections.click()
        await expect(this.page).toHaveURL('https://shop.hawk.ru/catalog/?section%5B%5D=599&section%5B%5D=669&section%5B%5D=670&section%5B%5D=680&section%5B%5D=601&section%5B%5D=608&section%5B%5D=567&section%5B%5D=594&section%5B%5D=638')
    }
    async Popular () {
        await expect(this.popular).toBeVisible()
        await expect(this.slaiderRight).toBeEnabled()
        this.slaiderRight.click()
        // После клика вправо проверяем, что левая кнопка стала активной
        await expect(this.slaiderLeft).toBeEnabled()
        // запускаем цикл на 10 кликов вправо
        for (let i = 0; i < 10; i++) {
            await this.slaiderRight.click();
            // Пауза для анимации слайдера
            await this.page.waitForTimeout(200);
        }
        // запускаем цикл на 11 кликов влево
        for (let i = 0; i < 11; i++) {
            await this.slaiderLeft.click();
            // Пауза для анимации слайдера
            await this.page.waitForTimeout(200);
        }
        // Делаем проверку, если не видит активную кнопку вправо, тест падает
        await expect(this.slaiderRight).toBeEnabled()
    }
    async checkFooterLinks() {
        const originalUrl = this.page.url();
        let checkedLinks = 0;
        let successfulLinks = 0;
        let failedLinks = 0;

        const mainFooterLinks = [
            { text: 'Доставка', href: '/delivery/' },
            { text: 'Контакты', href: '/contacts/' },
            { text: 'Джерси', href: '/catalog/jersey/' },
            { text: 'Одежда', href: '/catalog/clothes/' },
            { text: 'Аксессуары', href: '/catalog/attributes/' },
            { text: 'Сувениры', href: '/catalog/souvenirs/' },
            { text: 'Таблица размеров', href: '/size-table/' }
        ];

        for (const linkInfo of mainFooterLinks) {
            checkedLinks++;

            try {
                // Находим ссылку и кликаем
                const link = this.page.getByRole('link', { name: linkInfo.text, exact: false });
                await link.click();

                // Ждем навигации с более надежным таймаутом
                await this.page.waitForURL(/shop\.hawk\.ru/, { timeout: 10000 });
                await this.page.waitForLoadState('domcontentloaded');

                // Проверяем что страница загрузилась
                const title = await this.page.title();
                if (!title.toLowerCase().includes('404') && !title.toLowerCase().includes('error')) {
                    successfulLinks++;
                } else {
                    failedLinks++;
                }

                // Возвращаемся назад
                await this.page.goBack();
                await this.page.waitForLoadState('domcontentloaded');

            } catch (error) {
                failedLinks++;
                // В случае ошибки пробуем вернуться на главную
                try {
                    await this.page.goto(originalUrl, { waitUntil: 'domcontentloaded', timeout: 10000 });
                } catch {
                    // Продолжаем со следующей ссылкой
                }
            }

            await this.page.waitForTimeout(1000);
        }

        return {
            total: checkedLinks,
            successful: successfulLinks,
            failed: failedLinks
        };
    }
    async checkLegalFooterLinks() {
        let checkedLinks = 0;
        let successfulLinks = 0;
        let failedLinks = 0;
        const legalFooterLinks = [
            { text: 'Пользовательское соглашение', href: '/user_agreement.pdf' },
            { text: 'Публичная оферта', href: '/public_offerta.pdf' },
            { text: 'Правила обмена и возврата', href: '/exchange_refund_rules.pdf' },
            { text: 'Заявление об обмене товара', href: '/exchange_aplication.pdf' },
            { text: 'Заявление о возврате товара', href: '/refund_aplication.pdf' },
            { text: 'Политика конфиденциальности', href: 'https://www.hawk.ru/privacy_policy.pdf' },
            { text: 'Политика обработки персональных данных', href: 'https://www.hawk.ru/personal_data_processing_policy.pdf' },
            { text: 'Положение о проведении рекламной акции «Подписка на телеграмм-канал»', href: '/HKO-P-149_from_25.03.2025.pdf' },
            { text: 'Согласие на получение рекламы', href: '/HKO_P_10_dated_24_06_2025_Order_on_approval_of_consent_to_receive.pdf' }
        ];
        // Сохраняем контекст основной страницы
        const mainPage = this.page;

        for (const linkInfo of legalFooterLinks) {
            checkedLinks++;
            try {
                // Всегда проверяем что основная страница еще открыта
                if (mainPage.isClosed()) {
                    break;
                }
                const link = mainPage.getByRole('link', { name: linkInfo.text, exact: false });
                if (await link.isVisible()) {
                    // Открываем ссылку в новой вкладке
                    const context = mainPage.context();
                    const [newPage] = await Promise.all([
                        context.waitForEvent('page'),
                        link.click({ button: 'middle' })
                    ]);
                    // Ждем загрузки новой вкладки с таймаутом
                    await newPage.waitForLoadState('domcontentloaded', { timeout: 10000 });
                    // Проверяем что мы на PDF странице
                    const currentUrl = newPage.url();
                    // Для PDF проверяем что URL содержит .pdf
                    if (currentUrl.includes('.pdf')) {
                        successfulLinks++;
                        console.log(`✓ PDF открыт: ${linkInfo.text} -> ${currentUrl}`);
                    } else {
                        failedLinks++;
                        console.log(`✗ Не PDF: ${linkInfo.text} -> ${currentUrl}`);
                    }
                    // Закрываем вкладку
                    await newPage.close();
                } else {
                    failedLinks++;
                    console.log(`✗ Ссылка не видна: ${linkInfo.text}`);
                }
            } catch (error) {
                failedLinks++;
                console.log(`✗ Ошибка: ${linkInfo.text}`, error.message);
                // Пробуем восстановить состояние
                try {
                    if (!mainPage.isClosed()) {
                        await mainPage.bringToFront();
                    }
                } catch (e) {
                    // ignore
                }
            }
            // Короткая пауза между проверками
            if (!mainPage.isClosed()) {
                await mainPage.waitForTimeout(500);
            }
        }
        return {
            total: checkedLinks,
            successful: successfulLinks,
            failed: failedLinks
        };
    }
    async searchName(){
        await this.serch.click()
        await this.serch.fill('Шарф')
        await this.serchIkon.click()
        await expect(this.page.getByText('Категории')).toBeVisible()

    }
    async searchRandom(){
        await this.serch.click()
        await this.serch.fill('no valid')
        await this.serchIkon.click()
        await expect(this.page.getByText('По вашему запросу товары не найдены')).toBeVisible()

    }
    async searchDell(){
        await this.serch.click()
        await this.serch.fill('no valid')
        await this.serchClear.click()
        await expect(this.serch).toBeVisible()


    }
}

