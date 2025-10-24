const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

// Test utilities
const utils = require('../utils/test-utils');

// Helper function to ensure registration form is visible
async function ensureRegistrationForm(page) {
    try {
        // Check if registration form is already visible
        const isRegistrationVisible = await page.evaluate(() => {
            const regSection = document.getElementById('registrationSection');
            return regSection && regSection.classList.contains('active');
        });

        if (!isRegistrationVisible) {
            console.log('Switching to registration form...');
            // Click the registration link to show registration form
            await page.evaluate(() => {
                const regLink = document.querySelector('a[onclick="showRegistration()"]');
                if (regLink) regLink.click();
            });

            // Wait for registration section to have active class
            await page.waitForFunction(() => {
                const regSection = document.getElementById('registrationSection');
                return regSection && regSection.classList.contains('active');
            }, { timeout: 3000 });
        }

        // Additional wait to ensure form is fully rendered
        await new Promise(resolve => setTimeout(resolve, 500));

    } catch (error) {
        console.log('Error ensuring registration form:', error.message);
        // Fallback: try to show registration form directly
        await page.evaluate(() => {
            if (typeof showRegistration === 'function') showRegistration();
        });
        await page.waitForFunction(() => {
            const regSection = document.getElementById('registrationSection');
            return regSection && regSection.classList.contains('active');
        }, { timeout: 3000 });
    }
}

async function testRegistrationFunctionality() {
    console.log('🚀 Starting Registration Functionality Tests...\n');

    const browser = await puppeteer.launch({
        headless: false, // Show browser for screenshots
        defaultViewport: { width: 1366, height: 768 }
    });

    const page = await browser.newPage();

    // Enable console logging from the page
    page.on('console', msg => console.log('PAGE LOG:', msg.text()));

    const results = [];
    const testFile = path.join(__dirname, '../index.html');
    const fileUrl = `file://${testFile}`;

    try {

        // Test 1: Valid Registration
        console.log('📝 Test 1: Valid Registration');
        await page.goto(fileUrl);
        await page.waitForSelector('#loginIdentifier');

        // Ensure registration form is visible
        await ensureRegistrationForm(page);

        // Generate unique email for this test
        const timestamp = Date.now();
        const testEmail = `testuser${timestamp}@example.com`;

        await page.type('#regName', 'Test User');
        await page.type('#regEmail', testEmail);
        await page.type('#regPhone', '07501234567');
        await page.type('#regAge', '25');
        await page.type('#regPassword', 'Password123');
        await page.type('#regConfirmPassword', 'Password123');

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

        await page.waitForSelector('#registrationMessage', { timeout: 5000 });

        const regMessage = await page.$eval('#registrationMessage', el => el.textContent);

        const test1Result = {
            test: 'Valid Registration',
            status: regMessage.includes('successful') ? 'PASS' : 'FAIL',
            expected: 'Registration successful message',
            actual: regMessage,
            details: `Test email used: ${testEmail}`
        };

        results.push(test1Result);
        console.log(`✅ ${test1Result.status}: ${test1Result.test}\n`);

        // Ensure registration form is visible before screenshot
        await ensureRegistrationForm(page);
        await page.screenshot({ path: 'screenshots/registration-valid.png', fullPage: true });

        // Test 2: Email Already Exists
        console.log('📝 Test 2: Email Already Exists');
        await ensureRegistrationForm(page);

        await page.type('#regName', 'Another User');
        await page.type('#regEmail', 'test@example.com'); // Existing email
        await page.type('#regPhone', '07701234567');
        await page.type('#regAge', '30');
        await page.type('#regPassword', 'Password123');
        await page.type('#regConfirmPassword', 'Password123');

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

        const emailError = await page.$eval('#regEmailError', el => el.textContent);

        const test2Result = {
            test: 'Email Already Exists',
            status: emailError.includes('already registered') ? 'PASS' : 'FAIL',
            expected: 'Email already registered error',
            actual: emailError,
            details: 'Duplicate email validation working'
        };

        results.push(test2Result);
        console.log(`✅ ${test2Result.status}: ${test2Result.test}\n`);

        // Ensure registration form is visible before screenshot
        await ensureRegistrationForm(page);
        await page.screenshot({ path: 'screenshots/registration-email-exists.png', fullPage: true });

        // Test 3: Invalid Phone Format
        console.log('📝 Test 3: Invalid Phone Format');
        await ensureRegistrationForm(page);

        await page.evaluate(() => document.querySelector('#regName').value = '');
        await page.type('#regName', 'Test User');
        await page.evaluate(() => document.querySelector('#regEmail').value = '');
        const phoneTestTimestamp = Date.now();
        await page.type('#regEmail', `phone${phoneTestTimestamp}@example.com`);
        await page.evaluate(() => document.querySelector('#regPhone').value = '');
        await page.type('#regPhone', '123456789'); // Invalid format
        await page.evaluate(() => document.querySelector('#regAge').value = '');
        await page.type('#regAge', '25');
        await page.evaluate(() => document.querySelector('#regPassword').value = '');
        await page.type('#regPassword', 'Password123');
        await page.evaluate(() => document.querySelector('#regConfirmPassword').value = '');
        await page.type('#regConfirmPassword', 'Password123');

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

        const phoneError = await page.$eval('#regPhoneError', el => el.textContent);

        const test3Result = {
            test: 'Invalid Phone Format',
            status: phoneError.includes('valid Iraq phone') ? 'PASS' : 'FAIL',
            expected: 'Valid Iraq phone number error',
            actual: phoneError,
            details: 'Phone number format validation working'
        };

        results.push(test3Result);
        console.log(`✅ ${test3Result.status}: ${test3Result.test}\n`);

        // Ensure registration form is visible before screenshot
        await ensureRegistrationForm(page);
        await page.screenshot({ path: 'screenshots/registration-invalid-phone.png', fullPage: true });

        // Test 4: Age Below 18
        console.log('📝 Test 4: Age Below 18');
        await ensureRegistrationForm(page);

        await page.evaluate(() => document.querySelector('#regPhone').value = '');
        await page.type('#regPhone', '07501234567');
        await page.evaluate(() => document.querySelector('#regAge').value = '');
        await page.type('#regAge', '17'); // Under 18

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

        const ageError = await page.$eval('#regAgeError', el => el.textContent);

        const test4Result = {
            test: 'Age Below 18',
            status: ageError.includes('18 years') ? 'PASS' : 'FAIL',
            expected: 'Must be 18 years or older error',
            actual: ageError,
            details: 'Age validation working correctly'
        };

        results.push(test4Result);
        console.log(`✅ ${test4Result.status}: ${test4Result.test}\n`);

        // Ensure registration form is visible before screenshot
        await ensureRegistrationForm(page);
        await page.screenshot({ path: 'screenshots/registration-age-under-18.png', fullPage: true });

        // Test 5: Weak Password
        console.log('📝 Test 5: Weak Password');
        await ensureRegistrationForm(page);

        await page.evaluate(() => document.querySelector('#regAge').value = '');
        await page.type('#regAge', '25');
        await page.evaluate(() => document.querySelector('#regPassword').value = '');
        await page.type('#regPassword', 'weak'); // Weak password
        await page.evaluate(() => document.querySelector('#regConfirmPassword').value = '');
        await page.type('#regConfirmPassword', 'weak');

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

        const passwordError = await page.$eval('#regPasswordError', el => el.textContent);

        const test5Result = {
            test: 'Weak Password',
            status: passwordError.includes('8 characters') ? 'PASS' : 'FAIL',
            expected: 'Password requirements error',
            actual: passwordError,
            details: 'Password strength validation working'
        };

        results.push(test5Result);
        console.log(`✅ ${test5Result.status}: ${test5Result.test}\n`);

        // Ensure registration form is visible before screenshot
        await ensureRegistrationForm(page);
        await page.screenshot({ path: 'screenshots/registration-weak-password.png', fullPage: true });

        // Test 6: Password Mismatch
        console.log('📝 Test 6: Password Mismatch');
        await ensureRegistrationForm(page);

        await page.evaluate(() => document.querySelector('#regPassword').value = '');
        await page.type('#regPassword', 'Password123');
        await page.evaluate(() => document.querySelector('#regConfirmPassword').value = '');
        await page.type('#regConfirmPassword', 'Different123');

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

        const confirmError = await page.$eval('#regConfirmPasswordError', el => el.textContent);

        const test6Result = {
            test: 'Password Mismatch',
            status: confirmError.includes('do not match') ? 'PASS' : 'FAIL',
            expected: 'Passwords do not match error',
            actual: confirmError,
            details: 'Password confirmation validation working'
        };

        results.push(test6Result);
        console.log(`✅ ${test6Result.status}: ${test6Result.test}\n`);

        // Ensure registration form is visible before screenshot
        await ensureRegistrationForm(page);
        await page.screenshot({ path: 'screenshots/registration-password-mismatch.png', fullPage: true });

        // Generate CSV report
        await utils.generateCSVReport(results, 'automated-test-results-registration.csv');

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
            console.log('🎉 All registration tests passed successfully!');
        }

    } catch (error) {
        console.error('❌ Test Error:', error);
    } finally {
        // Generate CSV report even if tests failed
        if (results && results.length > 0) {
            try {
                await utils.generateCSVReport(results, 'automated-test-results-registration.csv');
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
    testRegistrationFunctionality().catch(console.error);
}

module.exports = testRegistrationFunctionality;