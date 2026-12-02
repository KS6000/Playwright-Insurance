class SendQuotePage {
    constructor(page) {
        this.page = page;
        this.selectSendQuoteOption = page.locator('#sendquote');
        this.email = page.locator('#email');
        this.phone = page.locator('#phone');
        this.username = page.locator('#username');
        this.password = page.locator('#password');
        this.confirmPassword = page.locator('#confirmpassword');
        this.comments = page.locator('#Comments');
        this.sendButton = page.locator('#sendemail');
        this.okButton = page.locator('.confirm');
        this.successMessage = page.getByText('Sending e-mail success!');
    }

    async enterEmail(email) {
        await this.email.fill(email);
    }

    async enterPhone(phone) {
        await this.phone.fill(phone);
    }

    async enterUsername(username) {
        await this.username.fill(username);
    }

    async enterPassword(password) {
        await this.password.fill(password);
    }

    async enterConfirmPassword(confirmPassword) {
        await this.confirmPassword.fill(confirmPassword);
    }

    async enterComments(comments) {
        await this.comments.fill(comments);
    }

    async clickSendButton() {
       await this.sendButton.click();
    }

    async clickSendQuoteTab() {
        await this.selectSendQuoteOption.click();
    }

    async clickOkButton() {
        await this.okButton.click();
    }
}

module.exports = {SendQuotePage};