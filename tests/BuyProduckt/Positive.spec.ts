import {Buyproduckt} from '../../Pages/Buy_produckt'
import {test} from "@playwright/test";
import {city} from "../../helpers/yourCity";

test.describe('Покупка товара', () => {
    let Buy_Produckt: Buyproduckt;
    test.beforeEach(async ({ page }) => {
        Buy_Produckt = new Buyproduckt(page);
    });
    test('СДЭК (Курьер. Не авторизованный)', async ({ page }) => {
        await city(page);
        await Buy_Produckt.CdekCourier();

    });
});