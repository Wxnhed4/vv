const puppeteer = require('puppeteer');
const path = require('path');

// Test utilities
const utils = require('../utils/test-utils');

async function testValidationFunctionality() {
    console.log('🚀 Starting Validation Functionality Tests...\n');

    const browser = await puppeteer.launch({
        headless: false,
        defaultViewport: { width: 1366, height: 768 }
    });

    const page = await browser.newPage();

    page.on('console', msg => console.log('PAGE LOG:', msg.text()));

    const results = [];
    const testFile = path.join(__dirname, '../index.html');
    const fileUrl = `file://${testFile}`;

    try {

        // Test 1: Login Empty Fields Validation
        console.log('📝 Test 1: Login Empty Fields Validation');
        await page.goto(fileUrl);
        await page.waitForSelector('#loginForm');

        // Click submit without filling anything
        try {
                await page.click('#loginForm button[type="submit"]');
            } catch (error) {
                console.log('Submit button click failed, trying alternative approach...');
                await new Promise(resolve => setTimeout(resolve, 500));
                // Alternative approach: use JavaScript to click
                await page.evaluate(() => {
                    const submitBtn = document.querySelector('#loginForm button[type="submit"]');
                    if (submitBtn) submitBtn.click();
                });
            }
        await new Promise(resolve => setTimeout(resolve, 1000));

        const identifierError = await page.$eval('#loginIdentifierError', el => el.textContent);
        const passwordError = await page.$eval('#loginPasswordError', el => el.textContent);

        const test1Result = {
            test: 'Login Empty Fields Validation',
            status: identifierError.includes('required') && passwordError.includes('required') ? 'PASS' : 'FAIL',
            expected: 'Both fields show required error',
            actual: `Identifier: "${identifierError}", Password: "${passwordError}"`,
            details: 'Empty field validation working correctly'
        };

        results.push(test1Result);
        console.log(`✅ ${test1Result.status}: ${test1Result.test}\n`);

        await page.screenshot({ path: 'screenshots/validation-login-empty.png', fullPage: true });

        // Test 2: Registration Empty Fields Validation
        console.log('📝 Test 2: Registration Empty Fields Validation');
        await page.click('a[onclick="showRegistration()"]');
        await page.waitForSelector('#registrationForm');

        // Click submit without filling anything
        try {
                await page.click('#registrationForm button[type="submit"]');
            } catch (error) {
                console.log('Submit button click failed, trying alternative approach...');
                await new Promise(resolve => setTimeout(resolve, 500));
                // Alternative approach: use JavaScript to click
                await page.evaluate(() => {
                    const submitBtn = document.querySelector('#registrationForm button[type="submit"]');
                    if (submitBtn) submitBtn.click();
                });
            }
        await new Promise(resolve => setTimeout(resolve, 1000));

        const nameError = await page.$eval('#regNameError', el => el.textContent);
        const emailErrorReg = await page.$eval('#regEmailError', el => el.textContent);

        const test2Result = {
            test: 'Registration Empty Fields Validation',
            status: nameError.includes('2 characters') && emailErrorReg ? 'PASS' : 'FAIL',
            expected: 'Name and email validation errors',
            actual: `Name: "${nameError}", Email: "${emailErrorReg}"`,
            details: 'Registration empty field validation working'
        };

        results.push(test2Result);
        console.log(`✅ ${test2Result.status}: ${test2Result.test}\n`);

        await page.screenshot({ path: 'screenshots/validation-registration-empty.png', fullPage: true });

        // Test 3: Real-time Email Validation
        console.log('📝 Test 3: Real-time Email Validation');
        await page.waitForSelector('#regEmail');
        await page.evaluate(() => document.querySelector('#regEmail').focus());
        await page.type('#regEmail', 'invalid-email');
        await page.evaluate(() => document.querySelector('#regEmail').blur()); // Trigger blur event
        await new Promise(resolve => setTimeout(resolve, 1000));

        const emailValidation = await page.$eval('#regEmailError', el => el.textContent);
        const emailFieldClass = await page.$eval('#regEmail', el => el.className);

        const test3Result = {
            test: 'Real-time Email Validation',
            status: emailValidation.includes('valid email') && emailFieldClass.includes('error') ? 'PASS' : 'FAIL',
            expected: 'Email validation error and error styling',
            actual: `Error: "${emailValidation}", Class: "${emailFieldClass}"`,
            details: 'Real-time email validation with visual feedback'
        };

        results.push(test3Result);
        console.log(`✅ ${test3Result.status}: ${test3Result.test}\n`);

        await page.screenshot({ path: 'screenshots/validation-email-realtime.png', fullPage: true });

        // Test 4: Phone Number Auto-formatting
        console.log('📝 Test 4: Phone Number Auto-formatting');
        await page.waitForSelector('#regPhone');
        await page.focus('#regPhone');
        await page.type('#regPhone', '07501234567');
        await new Promise(resolve => setTimeout(resolve, 500));

        const phoneValue = await page.$eval('#regPhone', el => el.value);

        const test4Result = {
            test: 'Phone Number Auto-formatting',
            status: phoneValue === '0750 123 4567' ? 'PASS' : 'FAIL',
            expected: '0750 123 4567',
            actual: phoneValue,
            details: 'Phone number auto-formatting working correctly'
        };

        results.push(test4Result);
        console.log(`✅ ${test4Result.status}: ${test4Result.test}\n`);

        await page.screenshot({ path: 'screenshots/validation-phone-formatting.png', fullPage: true });

        // Test 5: Password Strength Validation
        console.log('📝 Test 5: Password Strength Validation');
        await page.waitForSelector('#regPassword');
        await page.focus('#regPassword');
        await page.type('#regPassword', 'weak');
        await page.evaluate(() => document.querySelector('#regPassword').blur());
        await new Promise(resolve => setTimeout(resolve, 1000));

        const passwordValidation = await page.$eval('#regPasswordError', el => el.textContent);

        const test5Result = {
            test: 'Password Strength Validation',
            status: passwordValidation.includes('8 characters') ? 'PASS' : 'FAIL',
            expected: 'Password strength error message',
            actual: passwordValidation,
            details: 'Password strength validation working'
        };

        results.push(test5Result);
        console.log(`✅ ${test5Result.status}: ${test5Result.test}\n`);

        await page.screenshot({ path: 'screenshots/validation-password-strength.png', fullPage: true });

        // Test 6: Password Confirmation Validation
        console.log('📝 Test 6: Password Confirmation Validation');
        await page.waitForSelector('#regConfirmPassword');
        await page.focus('#regPassword');
        await page.evaluate(() => document.querySelector('#regPassword').value = '');
        await page.type('#regPassword', 'Password123');
        await page.focus('#regConfirmPassword');
        await page.type('#regConfirmPassword', 'Different123');
        await page.evaluate(() => document.querySelector('#regConfirmPassword').blur());
        await new Promise(resolve => setTimeout(resolve, 1000));

        const confirmValidation = await page.$eval('#regConfirmPasswordError', el => el.textContent);

        const test6Result = {
            test: 'Password Confirmation Validation',
            status: confirmValidation.includes('do not match') ? 'PASS' : 'FAIL',
            expected: 'Passwords do not match error',
            actual: confirmValidation,
            details: 'Password confirmation validation working'
        };

        results.push(test6Result);
        console.log(`✅ ${test6Result.status}: ${test6Result.test}\n`);

        await page.screenshot({ path: 'screenshots/validation-password-confirm.png', fullPage: true });

        // Test 7: Phone Number Validation in Login
        console.log('📝 Test 7: Phone Number Validation in Login');
        await page.click('a[onclick="showLogin()"]');
        await page.waitForSelector('#loginIdentifier');
        await page.focus('#loginIdentifier');
        await page.type('#loginIdentifier', '123456789');
        await page.type('#loginPassword', 'Password123');
        try {
                await page.click('#loginForm button[type="submit"]');
            } catch (error) {
                console.log('Submit button click failed, trying alternative approach...');
                await new Promise(resolve => setTimeout(resolve, 500));
                // Alternative approach: use JavaScript to click
                await page.evaluate(() => {
                    const submitBtn = document.querySelector('#loginForm button[type="submit"]');
                    if (submitBtn) submitBtn.click();
                });
            }
        await new Promise(resolve => setTimeout(resolve, 1000));

        const loginPhoneError = await page.$eval('#loginIdentifierError', el => el.textContent);

        const test7Result = {
            test: 'Phone Number Validation in Login',
            status: loginPhoneError.includes('valid Iraq phone') ? 'PASS' : 'FAIL',
            expected: 'Iraq phone number validation error',
            actual: loginPhoneError,
            details: 'Login phone number validation working'
        };

        results.push(test7Result);
        console.log(`✅ ${test7Result.status}: ${test7Result.test}\n`);

        await page.screenshot({ path: 'screenshots/validation-login-phone.png', fullPage: true });

        // Generate CSV report
        await utils.generateCSVReport(results, 'automated-test-results-validation.csv');

        // Generate automated test steps CSV files
        await utils.generateAutomatedTestStepsCSV('Login Validation', [
            { command: 'open', target: 'index.html', value: '' },
            { command: 'click', target: 'css=button[type="submit"]', value: '' },
            { command: 'waitForElementVisible', target: 'id=loginIdentifierError', value: '2000' },
            { command: 'verifyText', target: 'id=loginIdentifierError', value: 'Email or phone number is required' },
            { command: 'type', target: 'id=loginIdentifier', value: 'test@example.com' },
            { command: 'type', target: 'id=loginPassword', value: 'Password123' },
            { command: 'click', target: 'css=button[type="submit"]', value: '' },
            { command: 'screenshot', target: 'screenshots/validation-complete.png', value: '' }
        ], 'automated-test-steps-validation.csv');

        // Print summary
        console.log('\n📊 Test Summary:');
        console.log('='.repeat(50));
        results.forEach(result => {
            console.log(`${result.status === 'PASS' ? '✅' : '❌'} ${result.test}: ${result.status}`);
        });

        const passed = results.filter(r => r.status === 'PASS').length;
        const total = results.length;
        console.log(`\n🎯 Overall Result: ${passed}/${total} tests passed (${Math.round(passed/total*100)}%)`);

        if (passed === total) {
            console.log('🎉 All validation tests passed successfully!');
        }

    } catch (error) {
        console.error('❌ Test Error:', error);
    } finally {
        // Generate CSV report even if tests failed
        if (results && results.length > 0) {
            try {
                await utils.generateCSVReport(results, 'automated-test-results-validation.csv');
                console.log('📄 CSV report generated successfully');
            } catch (csvError) {
                console.error('❌ CSV generation failed:', csvError.message);
            }
        }

        await browser.close();
    }

    return results;
}

// Run tests if this file is executed directly
if (require.main === module) {
    testValidationFunctionality().catch(console.error);
}

module.exports = testValidationFunctionality;