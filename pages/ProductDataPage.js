class ProductDataPage {
    constructor(page) {
        this.page = page;
        this.productData = page.locator('#enterproductdata');
        this.startDate = page.locator('#startdate');
        this.insuranceSum = page.locator('#insurancesum');
        this.meritRating = page.locator('#meritrating');
        this.damageInsurance = page.locator('#damageinsurance');
        this.euroProtection = page.locator('label').filter({has: page.locator('#EuroProtection')});
        this.legalDefenseInsurance = page.locator('label').filter({has: page.locator('#LegalDefenseInsurance')});
        this.courtesycar = page.locator('#courtesycar');
        this.nextButton = page.locator('#nextselectpriceoption');
    }

    async clickProductData() {
    await this.productData.click();
    }

    async enterStartDate(date) {
        await this.startDate.fill(date);
    }

    async selectInsuranceSum(insuranceSum) {
        await this.insuranceSum.selectOption(insuranceSum);
    }

    async selectMeritRating(rating) {
        await this.meritRating.selectOption(rating);
    }

    async selectDamageInsurance(damage) {
        await this.damageInsurance.selectOption(damage);
    }

    async selectEuroProtection() {
        await this.euroProtection.click();
    }

    async selectLegalDefenseInsurance() {
        await this.legalDefenseInsurance.click();
    }

    async selectCourtesyCar(car) {
        await this.courtesycar.selectOption(car);
    }

    async clickNextButton() {
        await this.nextButton.click();
    }
}

module.exports = { ProductDataPage };