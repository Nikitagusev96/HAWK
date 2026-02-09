import {Buyproduckt} from '../../Pages/Buy_produckt'
import {test} from "@playwright/test";
import {city, city_ivanovo} from "../../helpers/yourCity";
import {loginAn, loginQa} from "../../helpers/authorization";
import {buyContent} from "../../helpers/buyproduckt";

test.describe('Валидация ошибок', () => {
    test.setTimeout(60000);
    let Buy_Produckt: Buyproduckt;
    test.beforeEach(async ({ page }) => {
        Buy_Produckt = new Buyproduckt(page);
    });
    test('СДЭК (Курьер. Пустое поле индекс)', async ({ page }) => {
        await city_ivanovo(page);
        await buyContent(page)
        await Buy_Produckt.CourierIndex();
    });
    test('СДЭК (Курьер. Пустое поле улица)', async ({ page }) => {
        await city(page);
        await buyContent(page)
        await Buy_Produckt.CourierStreet();
    });
    test('СДЭК (Курьер. Пустое поле дом)', async ({ page }) => {
        await city(page);
        await buyContent(page)
        await Buy_Produckt.CourierHouse();
    });
    test('СДЭК (Курьер. Пустое поле квартира)', async ({ page }) => {
        await city(page);
        await buyContent(page)
        await Buy_Produckt.CdekFlat();
    });
    test('СДЭК (Курьер. Пустое поле имя)', async ({ page }) => {
        await city(page);
        await buyContent(page)
        await Buy_Produckt.CdekName();
    });
    test('СДЭК (Курьер. Пустое поле фамилия)', async ({ page }) => {
        await city(page);
        await buyContent(page)
        await Buy_Produckt.CdekSurname();
    });
    test('СДЭК (Курьер. Пустое поле телефон)', async ({ page }) => {
        await city(page);
        await buyContent(page)
        await Buy_Produckt.CdekPhoneNumber();
    });
    test('СДЭК (Курьер. Пустое поле почта)', async ({ page }) => {
        await city(page);
        await buyContent(page)
        await Buy_Produckt.CdekEmail();
    });
});