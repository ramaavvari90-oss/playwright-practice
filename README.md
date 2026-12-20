# Playwright Practice Project

A beginner project to practise test automation with Playwright and JavaScript.

## What it tests
A small demo web app (`trial-practice-app.html`) that imitates a simplified
clinical-trial flow. It uses dummy data only.

- Login: valid and invalid credentials
- Patient screening: age boundary values (17, 18, 65, 66)

## Concepts used
- Locators by label and role
- Assertions
- `describe` and `beforeEach`
- Page Object Model (`pages/LoginPage.js`)

## How to run
1. Install Node.js
2. `npm install`
3. `npx playwright install`
4. `npx playwright test`

Demo login: `tester` / `Test@123` (dummy credentials)