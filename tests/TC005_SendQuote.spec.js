const { test, expect } = require ('@playwright/test');
const { VehicleDataPage } = require('../pages/VehicleDataPage');
const { InsurantDataPage } = require('../pages/InsurantDataPage');
const { ProductDataPage } = require('../pages/ProductDataPage');
const { PriceOptionPage } = require('../pages/PriceOptionPage');
const { SendQuotePage } = require('../pages/SendQuotePage');

test('TC005 Send Quote', async ({ page }) => {

    const vehicleDataPage = new VehicleDataPage(page);
    const insurantDataPage = new InsurantDataPage(page);
    const productDataPage  = new ProductDataPage(page);
    const priceOptionPage = new PriceOptionPage(page);
    const sendQuotePage = new SendQuotePage(page);

    await page.goto('https://sampleapp.tricentis.com/101/', {
    waitUntil: 'domcontentloaded'
    });

    await vehicleDataPage.clickAutomobile();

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

    await productDataPage.enterStartDate('02/02/2027');

    await productDataPage.selectInsuranceSum('3.000.000,00');

    await productDataPage.selectMeritRating('Super Bonus');

    await productDataPage.selectDamageInsurance('No Coverage');

    await productDataPage.selectEuroProtection();

    await productDataPage.selectLegalDefenseInsurance();

    await productDataPage.selectCourtesyCar('No');

    await productDataPage.clickNextButton();

    await expect(page.locator('#selectpriceoption')).toBeVisible();

    await priceOptionPage.selectGold();

    await priceOptionPage.clickNextButton();

    await expect(page.locator('#sendquote')).toBeVisible();

    await sendQuotePage.enterEmail('BFriday@example.com');

    await sendQuotePage.enterPhone('07777990011');

    await sendQuotePage.enterUsername('B.Dog');

    await sendQuotePage.enterPassword('BlackJack11');

    await sendQuotePage.enterConfirmPassword('BlackJack11');

    await sendQuotePage.enterComments('Lights out');

    await sendQuotePage.clickSendButton();

    await expect(sendQuotePage.successMessage).toBeVisible( { timeout: 15000 } );

    await sendQuotePage.clickOkButton();
});