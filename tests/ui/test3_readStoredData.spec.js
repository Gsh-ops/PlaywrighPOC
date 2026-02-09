const { test, expect } = require('@playwright/test');
const { readData } = require('../../utils/fileUtils');

test('Read stored Text Box output and validate', async () => {
  const storedData = readData('textBoxResult');

  expect(storedData.name).toContain('Girish');
  expect(storedData.email).toContain('girish@test.com');
});
