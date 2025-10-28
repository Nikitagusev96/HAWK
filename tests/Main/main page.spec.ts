import {Main} from '../../Pages/Main'

import {test} from "@playwright/test";
import {city} from "../../helpers/yourCity";

test.describe('Кликабельность Главной страницы', () => {
    let main: Main;
    test.beforeEach(async ({ page }) => {
        main = new Main(page);
    });
    test('Кликабельность шапки', async ({ page }) => {
        await city(page);
        await main.header();
        await main.checkExternalLinks();
    });
});