const { test, expect } = require('@playwright/test');
const { TextBoxPage } = require('../../pages/TextBoxPage');
const { writeData } = require('../../utils/fileUtils');

test('Fill Text Box form and store output', async ({ page }) => {
  const textBox = new TextBoxPage(page);

  const inputData = {
    name: 'Girish Laddha',
    email: 'girish@test.com',
    currentAddress: 'Pune',
    permanentAddress: 'Latur'
  };

  await textBox.open();
  await textBox.fillForm(inputData);
  await textBox.submit();

  const output = await textBox.getOutput();

  writeData('textBoxResult', output);

  expect(output.name).toContain(inputData.name);
});
