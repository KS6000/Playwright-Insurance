class InsurantDataPage {
    constructor(page) {
        this.page = page;
        this.insurantData = page.locator('#enterinsurantdata');
        this.firstName = page.locator('#firstname');
        this.lastName = page.locator('#lastname');
        this.birthDate = page.locator('#birthdate');
        this.genderMale = page.locator('label').filter({ has: page.locator('#gendermale') });
        this.genderFemale = page.locator('label').filter({ has: page.locator('#genderfemale') });
        this.streetAddress = page.locator('#streetaddress');
        this.countryDropdown = page.locator('#country');
        this.zipCode = page.locator('#zipcode');
        this.city = page.locator('#city');
        this.occupation = page.locator('#occupation');
        this.hobbySpeeding = page.locator('label').filter({ has: page.locator('#speeding') });
        this.hobbyBungeeJumping = page.locator('#bungeejumping');
        this.hobbyCliffDiving = page.locator('#cliffdiving');
        this.hobbySkyDiving = page.locator('#skydiving');
        this.hobbyOther = page.locator('#other');
        this.website = page.locator('#website');
        this.picture = page.locator('#picturecontainer');
        this.nextButton = page.locator('#nextenterproductdata');
    }

    async clickInsurantData() {
    await this.insurantData.click();
    }

    async enterFirstName(firstName) {
        await this.firstName.fill(firstName);
    }

    async enterLastName(lastName) {
        await this.lastName.fill(lastName);
    }

    async enterBirthDate(birthDate) {
        await this.birthDate.fill(birthDate);
    }

    async enterGenderMale() {
        await this.genderMale.click();
    }

    async enterGenderFemale() {
        await this.genderFemale.click();
    }

    async enterStreetAddress(streetAddress) {
        await this.streetAddress.fill(streetAddress);
    }

    async enterCountryDropdown(country) {
        await this.countryDropdown.selectOption(country);
    }

    async enterZipCode(zipCode) {
        await this.zipCode.fill(zipCode);
    }

    async enterCity(city) {
        await this.city.fill(city);
    }

    async enterOccupation(occupation) {
        await this.occupation.selectOption(occupation);
    }

    async enterHobbySpeeding() {
        await this.hobbySpeeding.click();
    }

    async enterHobbyBungeeJumping() {
        await this.hobbyBungeeJumping.click();
    }

    async enterHobbyCliffDiving() {
        await this.hobbyCliffDiving.click();
    }

    async enterHobbySkyDiving() {
        await this.hobbySkyDiving.click();
    }

    async enterHobbyOther() {
        await this.hobbyOther.click();
    }

    async enterWebsite(Website) {
        await this.website.fill(Website);
    }

    async uploadPicture(filepath) {
        await this.picture.setInputFiles(filepath);
    }

    async clickNextButton() {
        await this.nextButton.click();
    }
}

module.exports = { InsurantDataPage };