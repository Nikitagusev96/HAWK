import {Buyproduckt} from '../../Pages/Buy_produckt'
import {test} from "@playwright/test";
import {city, city_ivanovo} from "../../helpers/yourCity";
import {loginAn, loginQa} from "../../helpers/authorization";
import {buyContent} from "../../helpers/buyproduckt";

test.describe('Покупка товара', () => {
    test.setTimeout(60000);
    let Buy_Produckt: Buyproduckt;
    test.beforeEach(async ({ page }) => {
        Buy_Produckt = new Buyproduckt(page);
    });
    test('СДЭК (Курьер. Не авторизованный)', async ({ page }) => {
        await city_ivanovo(page);
        await buyContent(page)
        await Buy_Produckt.CdekCourier();
    });
    test('СДЭК (ПВЗ). Не авторизованный)', async ({ page }) => {
        await city_ivanovo(page);
        await buyContent(page)
        await Buy_Produckt.CdekPvz();
    });
    test('СДЭК (Постамат). Не авторизованный)', async ({ page }) => {
        await city_ivanovo(page);
        await buyContent(page)
        await Buy_Produckt.CdekPostamat();
    });
    test('Почта курьером. Не авторизованный', async ({ page }) => {
        await city_ivanovo(page);
        await buyContent(page)
        test.setTimeout(60000);
        await Buy_Produckt.PostCourier();
    });
    test('Самовывоз. Авторизованный', async ({ page }) => {
        await loginQa(page);
        test.setTimeout(60000);
        await Buy_Produckt.Pickup();
    });
    test('Самовывоз Арена.Не Авторизованный', async ({ page }) => {
        test.setTimeout(60000);
        await city(page);
        await Buy_Produckt.Pickup_arena();
    });
});

