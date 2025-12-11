import {Buyproduckt} from '../../Pages/Buy_produckt'
import {test} from "@playwright/test";
import {city} from "../../helpers/yourCity";
import {loginAn} from "../../helpers/authorization";

test.describe('Покупка товара', () => {
    test.setTimeout(60000);
    let Buy_Produckt: Buyproduckt;
    test.beforeEach(async ({ page }) => {
        Buy_Produckt = new Buyproduckt(page);
    });
    test('СДЭК (Курьер. Не авторизованный)', async ({ page }) => {
        await city(page);
        await Buy_Produckt.CdekCourier();
    });
    test('СДЭК (ПВЗ). Не авторизованный)', async ({ page }) => {
        await city(page);
        await Buy_Produckt.CdekPvz();
    });
    test('СДЭК (Постамат). Не авторизованный)', async ({ page }) => {
        await city(page);
        await Buy_Produckt.CdekPostamat();
    });
});
