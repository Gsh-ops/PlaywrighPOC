const { test, expect } = require('@playwright/test');

let conversionCost;
let convertedFile;

test.beforeAll(async ({ request }) => {
  const response = await request.post(
    'https://v2.convertapi.com/convert/pdf/to/docx',
    {
      headers: {
        Authorization: `Bearer ${process.env.CONVERT_API_SECRET}`,
        'Content-Type': 'application/json'
      },
      data: {
        Parameters: [
          {
            Name: 'File',
            FileValue: {
              Url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
            }
          }
        ]
      }
    }
  );

  expect(response.status()).toBe(200);

  const body = await response.json();

  conversionCost = body.ConversionCost;
  convertedFile = body.Files[0];
});

test('Validate conversion metadata', async () => {
  expect(conversionCost).toBeGreaterThan(0);
  expect(convertedFile.FileExt).toBe('docx');
  expect(convertedFile.FileName).toContain('.docx');
});

test('Validate converted file content exists', async () => {
  expect(convertedFile.FileData).toBeTruthy();
  expect(convertedFile.FileData.length).toBeGreaterThan(1000);
});
