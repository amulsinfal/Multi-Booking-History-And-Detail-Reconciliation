## Assignment #4 Multi Booking History and Detail Reconciliation

## Tools:

1. Nodejs
2. npm
3. vscode

---

## Folder creation:

1. Create an Multi-Booking-History-And-Detail-Reconciliation folder  
```
    mkdir Multi-Booking-History-And-Detail-Reconciliation  
```

2. Go to Multi-Booking-History-And-Detail-Reconciliation folder  
```
    cd Multi-Booking-History-And-Detail-Reconciliation  
```

---

## Installing playwright:

1. Command to Install playwright in the Multi-Booking-History-And-Detail-Reconciliation folder  
```
    npm init playwright@latest
```

## Response to installer questions:

1. Do you want to use TypeScript or JavaScript? **Javascript**  
2. Where to put your end-to-end tests? **tests** Location to store the *.spec.ts/ *.spec.js test files  
3. Add a GitHub Actions workflow? (Y/n) **true** Creates the github action playwright.yml file.  
4. Install Playwright browsers (can be done manually via 'npx playwright install')? (Y/n) **true**  This downloads Chromium, Firefox and WebKit engines.  

---

## Following file and folders are generated:

Multi-Booking-History-And-Detail-Reconciliation  
  .github/workflows/playwright.yml  
  node_modules  
  tests/example.spec.js  
  playwright.config.js  
  package-lock.json  
  package.json  
  .gitignore  

---

## Tests:
The test scripts created are saved in the ./tests folder.  

1. tests\MultipleBooking.spec.js  

## To Run the test:

1. npx playwright test  
-- Runs all the test in headless mode and for all the projects in playwright.config.js file  

2. npx playwright test tests/MultipleBooking.spec.js   
-- Runs the specific test.  

3. npx playwright show-report    
-- opens the generate html report  

4. npx playwright test --project=chromium --headed  
-- Runs all the tests in chromium project and in headed mode (browser is visible)  