const { test, expect } = require ('@playwright/test');
const { VehicleDataPage } = require('../pages/VehicleDataPage');
const { InsurantDataPage } = require('../pages/InsurantDataPage');

test('TC002 Insurant Data', async ({ page }) => {

    const vehicleDataPage = new VehicleDataPage(page);
    const insurantDataPage = new InsurantDataPage(page);

     await page.goto('https://sampleapp.tricentis.com/101/', {
    waitUntil: 'domcontentloaded'
    });

    await vehicleDataPage.clickAutomobile();

    await insurantDataPage.clickInsurantData();

    await insurantDataPage.enterFirstName('John');

    await insurantDataPage.enterLastName('Smith');

    await insurantDataPage.enterBirthDate('09/12/1990');

    await insurantDataPage.enterGenderMale();

    await insurantDataPage.enterStreetAddress('4 Test St London');

    await insurantDataPage.enterCountryDropdown('United Kingdom');

    await insurantDataPage.enterZipCode('12345');

    await insurantDataPage.enterCity('London');

    await insurantDataPage.enterOccupation('Employee');

    await insurantDataPage.enterHobbySpeeding();

    await insurantDataPage.enterWebsite('www.jsmith.com');

    await insurantDataPage.clickNextButton();

    await expect(page.locator('#enterproductdata')).toBeVisible();
});