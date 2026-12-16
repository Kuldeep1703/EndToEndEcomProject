# Playwright Automation Framework

## Project Overview
This project is an end-to-end test automation framework built using Playwright with TypeScript and the Page Object Model (POM) design pattern.

The framework is designed to automate UI test cases for the SauceDemo application.

## Tech Stack
- Playwright
- TypeScript
- Node.js
- Page Object Model (POM)
- Git & GitHub

## Project Structure

```text
PageObjectModel/
├── pages/
│   ├── loginPage.ts
│   └── inventoryPage.ts
├── tests/
│   └── login.spec.ts
├── playwright.config.ts
├── package.json
├── README.md
└── .gitignore
```

## Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Execute Tests

Run all tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run a specific test:

```bash
npx playwright test tests/login.spec.ts
```

## Test Reports

Generate and open the HTML report:

```bash
npx playwright show-report
```

## Design Pattern

This framework follows the Page Object Model (POM), separating page locators and page actions from test scripts to improve maintainability and reusability.

## Author
Kuldeep Solanke