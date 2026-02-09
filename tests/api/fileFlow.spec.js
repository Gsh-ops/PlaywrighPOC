const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const OUTPUT_FILE = path.join(__dirname, 'converted.docx');

test.beforeAll(async ({ request }) => {
  expect(process.env.CONVERT_API_SECRET).toBeTruthy();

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
  const base64Data = body.Files[0].FileData;

  const buffer = Buffer.from(base64Data, 'base64');
  fs.writeFileSync(OUTPUT_FILE, buffer);

  expect(fs.existsSync(OUTPUT_FILE)).toBeTruthy();
});

/**
 * 2.1 File exists and readable
 */
test('API Test 1 – Validate downloaded file', async () => {
  const stats = fs.statSync(OUTPUT_FILE);
  expect(stats.size).toBeGreaterThan(1000);
});

/**
 * 2.2 Upload file
 */
test('API Test 2 – Upload previously downloaded file', async ({ request }) => {
  const fileBuffer = fs.readFileSync(OUTPUT_FILE);

  const response = await request.post(
    'https://v2.convertapi.com/convert/docx/to/pdf',
    {
      headers: {
        Authorization: `Bearer ${process.env.CONVERT_API_SECRET}`
      },
      multipart: {
        File: {
          name: 'converted.docx',
          mimeType:
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          buffer: fileBuffer
        }
      }
    }
  );

  expect(response.status()).toBe(200);
});

/**
 * 2.3 Auth validation
 */
test('API Test 3 – Auth token validation', async ({ request }) => {
  const response = await request.get(
    'https://v2.convertapi.com/user',
    {
      headers: {
        Authorization: `Bearer ${process.env.CONVERT_API_SECRET}`
      }
    }
  );

  expect(response.status()).toBe(200);
});
