const { test, expect } = require ('@playwright/test');
const { VehicleDataPage } = require('../pages/VehicleDataPage');
const { InsurantDataPage } = require('../pages/InsurantDataPage');
const { ProductDataPage } = require('../pages/ProductDataPage');

test('TC003 Product Data', async ({ page }) => {

    const vehicleDataPage = new VehicleDataPage(page);
    const insurantDataPage = new InsurantDataPage(page);
    const productDataPage = new ProductDataPage(page);

     await page.goto('https://sampleapp.tricentis.com/101/', {
    waitUntil: 'domcontentloaded'
    });

    await vehicleDataPage.clickAutomobile();

    await productDataPage.clickProductData();

    await productDataPage.enterStartDate('12/12/2026');

    await productDataPage.selectInsuranceSum('3.000.000,00');

    await productDataPage.selectMeritRating('Super Bonus');

    await productDataPage.selectDamageInsurance('No Coverage');

    await productDataPage.selectEuroProtection();

    await productDataPage.selectLegalDefenseInsurance();

    await productDataPage.selectCourtesyCar('No');

    await productDataPage.clickNextButton();

    await expect(page.locator('#selectpriceoption')).toBeVisible();

});