const { test, expect } = require ('@playwright/test');
const { VehicleDataPage } = require('../pages/VehicleDataPage');

test('TC001 Vehicle Data', async ({ page }) => {

    const vehicleDataPage = new VehicleDataPage(page);

    await page.goto('https://sampleapp.tricentis.com/101/', {
    waitUntil: 'domcontentloaded'
    });

    await vehicleDataPage.clickAutomobile();

    await vehicleDataPage.selectMake('BMW');

    await vehicleDataPage.enterEnginePerformance('150');

    await vehicleDataPage.enterDateOfManufacture('06/15/2020');

    await vehicleDataPage.selectNumberofSeats('5');

    await vehicleDataPage.selectFuelType('Petrol');

    await vehicleDataPage.enterListPrice('30000');

    await vehicleDataPage.enterLicensePlateNumber('BMW2020');

    await vehicleDataPage.enterAnnualMileage('12000');

    await vehicleDataPage.clickNextButton();
});


