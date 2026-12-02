# 🚗 Playwright Insurance Automation Project

[![Playwright Tests](https://github.com/KS6000/Playwright-Insurance/actions/workflows/playwright.yml/badge.svg)](https://github.com/KS6000/Playwright-Insurance/actions/workflows/playwright.yml)

## 📌 Project Overview

This project demonstrates end-to-end UI test automation
of the Tricentis Vehicle Insurance application using
Playwright, JavaScript and the Page Object Model (POM)
design pattern.

The automation suite covers the complete automobile
insurance quote journey, from entering vehicle details
to submitting an insurance quote.

## 🛠️ Technologies Used

- Playwright
- JavaScript
- Node.js
- Page Object Model (POM)
- Visual Studio Code
- Git and GitHub
- GitHub Actions (CI)
- Playwright HTML Reporter

## 🎯 Test Coverage

| Test Case | Test Scenario | Status |
|-----------|---------------|--------|
| TC001 | Enter Vehicle Data | Passed |
| TC002 | Enter Insurant Data | Passed |
| TC003 | Enter Product Data | Passed |
| TC004 | Select Price Option | Passed |
| TC005 | Send Insurance Quote | Passed |

## 🌐 Cross-Browser Testing

The automation suite was executed across three browsers:

| Browser | Tests Passed | Pass Rate |
|---------|--------------|-----------|
| Chromium | 5/5 | 100% |
| Firefox | 5/5 | 100% |
| WebKit | 5/5 | 100% |
| **Total** | **15/15** | **100%** |

## 🏗️ Framework Design

The project implements the Page Object Model design
pattern to improve code maintainability, readability
and reusability.

Key framework features include:

- Separation of test logic and page interactions
- Reusable page methods and locators
- Structured test cases
- Playwright assertions
- Cross-browser execution
- Automated HTML reporting
- Continuous integration using GitHub Actions

## 🔍 Cross-Browser Challenge: WebKit

During cross-browser testing, an issue was identified
when activating the Automobile tab in TC005.

Chromium and Firefox worked with a single invocation
of the clickAutomobile() method. However, WebKit
required an additional invocation for the test to
complete successfully.

Both method calls were intentionally retained as a
cross-browser workaround.

This implementation was successfully validated locally
and in GitHub Actions, with all 15 tests passing.

The underlying cause of the WebKit behaviour has not
been conclusively established.

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/KS6000/Playwright-Insurance.git
cd Playwright-Insurance
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Install Playwright browsers

```bash
npx playwright install
```

### 4. Execute the complete test suite

```bash
npx playwright test
```

### 5. View the HTML test report

```bash
npx playwright show-report
```

## 🚀 Continuous Integration – GitHub Actions

The project integrates GitHub Actions to execute
automated tests within a continuous integration
environment.

The workflow performs the following steps:

- Checkout the repository
- Configure Node.js
- Install project dependencies
- Install Playwright browsers
- Execute the complete automation suite
- Upload the Playwright report as an artifact

The first GitHub Actions workflow completed
successfully on 2 December 2026.

## 📊 Test Execution Results

| Environment | Passed | Failed | Pass Rate |
|-------------|--------|--------|-----------|
| Local Execution | 15 | 0 | 100% |
| GitHub Actions | 15 | 0 | 100% |

- Total test scenarios: 5
- Total cross-browser tests: 15
- GitHub Actions workflow duration: 2m 8s
- CI test execution duration: 1m 9s

## 📸 Test Evidence

The Insurance-Project-Evidence folder contains:

- Individual test execution screenshots
- Page Object Model screenshots
- Full test suite execution evidence
- Playwright HTML report screenshots
- GitHub Actions CI execution evidence

[View Test Evidence](./Insurance-Project-Evidence)

## 💡 Skills Demonstrated

- End-to-end UI automation
- JavaScript programming
- Page Object Model framework design
- Cross-browser compatibility testing
- Test execution and reporting
- Troubleshooting and problem-solving
- Git version control
- Continuous integration with GitHub Actions

## 👨‍💻 Author

Developed as part of my Automation Test Engineering
portfolio, demonstrating practical experience in
modern test automation and continuous integration.

GitHub: https://github.com/KS6000

## 📅 Project Completion

December 2026
