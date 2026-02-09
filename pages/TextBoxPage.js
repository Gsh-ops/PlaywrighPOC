const { BasePage } = require('./BasePage');

class TextBoxPage extends BasePage {
  constructor(page) {
    super(page);

    this.fullName = page.locator('#userName');
    this.email = page.locator('#userEmail');
    this.currentAddress = page.locator('#currentAddress');
    this.permanentAddress = page.locator('#permanentAddress');
    this.submitBtn = page.locator('#submit');

    this.outputName = page.locator('#name');
    this.outputEmail = page.locator('#email');
  }

  async open() {
    await this.navigate('https://demoqa.com/text-box');
  }

  async fillForm(data) {
    await this.fullName.fill(data.name);
    await this.email.fill(data.email);
    await this.currentAddress.fill(data.currentAddress);
    await this.permanentAddress.fill(data.permanentAddress);
  }

  async submit() {
    await this.submitBtn.scrollIntoViewIfNeeded();
    await this.submitBtn.click({ force: true });
  }

  async getOutput() {
    return {
      name: await this.outputName.textContent(),
      email: await this.outputEmail.textContent()
    };
  }
}

module.exports = { TextBoxPage };
