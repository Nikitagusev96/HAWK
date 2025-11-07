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
    test('Категории', async ({ page }) => {
        await city(page);
        await main.category();
    });
    test('Популярное', async ({ page }) => {
        await city(page);
        await main.Popular();
    });
    test('Проверка футера', async ({ page }) => {
        await city(page);
        await main.checkFooterLinks();
    });
    test('Проверка правовых ссылок футера', async ({ page }) => {
        await city(page);
        await main.checkLegalFooterLinks();
    });
    test('Поиск по имени товара', async ({ page }) => {
        await city(page);
        await main.searchName();
    });
    test('Поиск.Ввод не валидных данных', async ({ page }) => {
        await city(page);
        await main.searchRandom();
    });
    test('Поиск.Удаление всех символов', async ({ page }) => {
        await city(page);
        await main.searchDell();
    });
});