class PriceOptionPage {
    constructor(page) {
        this.page =page;
        this.selectPriceOption = page.locator('#selectpriceoption');
        this.goldOption = page.locator('label').filter({has: page.locator('#selectgold')});
        this.nextButton = page.locator('#nextsendquote');
 }

    async selectGold() {
        await this.goldOption.click();
    }

     async clickNextButton() {
        await this.nextButton.click();
    }
}


module.exports = { PriceOptionPage };