# ESTests QA Automation

Automated end-to-end tests for the EST student registration and login flows using Playwright and JavaScript.

![Playwright](https://img.shields.io/badge/Playwright-45ba4b?style=flat&logo=playwright&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white)
![dotenv](https://img.shields.io/badge/dotenv-ECD53F?style=flat&logo=dotenv&logoColor=black)

---

## Project structure

```
estests-qa-automation/
├── data/
│   └── studentData.js
├── fixtures/
│   ├── national_id_copy.jpg
│   ├── passport_copy.jpg
│   └── student_photo.jpg
├── pages/
│   ├── LoginPage.js
│   └── RegistrationPage.js
├── tests/
│   ├── student-login.spec.js
│   └── student-registration.spec.js
├── .env.example
├── .gitignore
├── package.json
└── playwright.config.js
```

---

## Test coverage

### Test case 1 — Student registration (Egypt)

- Opens the Egypt EST student registration flow
- Fills required student information
- Selects Egypt as country/nationality
- Uploads required student documents
- Fills school information
- Submits the registration form
- Validates the final registration outcome

### Test case 2 — Student login

- Opens the Egypt EST website
- Logs in with a verified student account
- Validates redirect to the dashboard
- Verifies dashboard navigation items are visible

---

## Important assumptions

> The main site `https://estests.com` redirects Egypt users to `https://egypt.estests.com` after selecting Egypt. For test stability, the automated registration and login tests start directly from the Egypt-specific site.

> Newly registered accounts require email verification before login. Because email verification is outside the tested UI flow, the login test uses a pre-verified student account stored in environment variables.

> Registration may return a backend validation error if generated identity data already exists. The test validates either successful registration or a clear registration validation response.

---

## Environment variables

Create a `.env` file in the project root:

```env
ESTUDENT_EMAIL=your_verified_student_email@example.com
ESTUDENT_PASSWORD=your_verified_student_password
```

>  Do not commit `.env` to GitHub.

---

## Setup

Install dependencies:

```bash
npm install
```

Install Playwright browsers if needed:

```bash
npx playwright install
```

---

## Running tests

| Command | Description |
|---|---|
| `npm test` | Run all tests |
| `npm run test:headed` | Run tests in headed mode |
| `npm run test:registration` | Registration test only |
| `npm run test:login` | Login test only |
| `npm run report` | View Playwright HTML report |

---

## Reporting

Playwright generates an HTML report after test execution. Open it with `npm run report`. Test results clearly show passed and failed test cases in both the terminal and the HTML report.

## Test Execution Evidence

The registration and login test suites were executed successfully across Chromium, Firefox, and WebKit.

![Playwright passing tests](docs/test-results.png)
