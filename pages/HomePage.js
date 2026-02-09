const { BasePage } = require('./BasePage');

class HomePage extends BasePage {
  constructor(page) {
    super(page);

    this.elementsCard = page.locator('div.card-body h5:text("Elements")');
  }

 async open() {
  await this.page.goto('https://demoqa.com', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });
}

  async clickElements() {
    await this.elementsCard.click();
  }
}

module.exports = { HomePage };
