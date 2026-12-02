class VehicleDataPage {
    constructor(page) {
        this.page = page;
        this.automobile = page.locator('#nav_automobile').first();
        this.makeDropdown = page.locator('#make');
        this.enginePerformance = page.locator('#engineperformance');
        this.dateOfManufacture = page.locator('#dateofmanufacture');
        this.numberOfSeatsDropdown = page.locator('#numberofseats');
        this.fuelTypeDropdown = page.locator('#fuel');
        this.listPrice = page.locator('#listprice');
        this.licensePlateNumber = page.locator('#licenseplatenumber');
        this.annualMileage = page.locator('#annualmileage');
        this.nextButton = page.locator('#nextenterinsurantdata');
    }

    async clickAutomobile() {
        await this.automobile.click();
    }

    async selectMake(make) {
        await this.makeDropdown.selectOption(make);
    }

    async enterEnginePerformance(performance) {
    await this.enginePerformance.fill(performance);
    }

    async enterDateOfManufacture(date) {
    await this.dateOfManufacture.fill(date);
    }

    async selectNumberofSeats(numberOfSeats) {
    await this.numberOfSeatsDropdown.selectOption(numberOfSeats);
    }

    async selectFuelType(fuelType) {
    await this.fuelTypeDropdown.selectOption(fuelType);
    }

    async enterListPrice(listPrice) {
    await this.listPrice.fill(listPrice);
    }

    async enterLicensePlateNumber(licensePlateNumber) {
    await this.licensePlateNumber.fill(licensePlateNumber);
    }

    async enterAnnualMileage(annualMileage) {
    await this.annualMileage.fill(annualMileage);
    }

    async clickNextButton() {
    await this.nextButton.click();
    }
}

module.exports = { VehicleDataPage };
