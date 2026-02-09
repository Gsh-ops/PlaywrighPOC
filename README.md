<<<<<<< HEAD

# Playwright Automation – UI & API Testing

This project demonstrates **automation testing using Playwright** for both:

- **UI (Browser) Testing**
- **API Testing**

The API tests include **file download, file upload, and authentication**.

---

## 1. Tools & Technologies Used

- Node.js
- Playwright
- JavaScript
- REST API (ConvertAPI)

---

## 2. Project Structure

```
playwright-poc/
│
├── tests/
│   ├── ui/                  # UI automation tests
│   └── api/
│       └── fileFlow.spec.js # API assignment tests
│
├── playwright.config.js
├── package.json
└── README.md
```

---

## 3. Prerequisites

### Install Node.js
Verify installation:
```
node -v
npm -v
```

---

## 4. Install Dependencies

From project root:
```
npm install
```

Install Playwright browsers:
```
npx playwright install
```

---

## 5. Environment Setup (Required for API Tests)

API tests use ConvertAPI which requires an authentication token.

### PowerShell (Windows)

```
$env:CONVERT_API_SECRET="YOUR_CONVERTAPI_API_KEY"
```

Verify:
```
echo $env:CONVERT_API_SECRET
```

Note: The environment variable must be set in the same terminal where tests are executed.

---

## 6. UI Automation Tests

### Run all UI tests
```
npx playwright test tests/ui
```

### Run UI tests in headed mode
```
npx playwright test tests/ui --headed
```

---

## 7. API Automation Tests --

### File
```
tests/api/fileFlow.spec.js
```

### What this file implements

#### 2.1 File download, read, and write
- Downloads a sample PDF using API
- Converts PDF → DOCX
- Reads response content
- Writes the file (converted.docx) to disk

#### 2.2 File upload
- Reads the created converted.docx
- Uploads the same file using API

#### 2.3 Authentication token usage
- Uses Authorization: Bearer <token> header
- All API calls require authentication

---

### Run API assignment tests
```
npx playwright test tests/api/fileFlow.spec.js
```

After execution:
```
tests/api/
 ├── fileFlow.spec.js
 └── converted.docx
```

---

## 8. Run All Tests (UI + API)

```
npx playwright test
```

---

## 9. Test Report

After execution:
```
npx playwright show-report
```

---

## 11. Conclusion

This project fulfills the requirements by implementing Playwright-based UI and API automation, including file handling and authenticated API testing.
=======
# PlaywrighPOC
Playwright UI and API testing flow
>>>>>>> 4951a841be6ce372a1b1c051e9d18e06395a5092
