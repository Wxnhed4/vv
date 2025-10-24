const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

// Test utilities
const utils = require('../utils/test-utils');

// Helper function to ensure login form is visible
async function ensureLoginForm(page) {
    try {
        // Check if login form is already visible
        const isLoginVisible = await page.evaluate(() => {
            const loginSection = document.getElementById('loginSection');
            return loginSection && loginSection.classList.contains('active');
        });

        if (!isLoginVisible) {
            console.log('Switching to login form...');
            // Click the login link to show login form
            await page.evaluate(() => {
                const loginLink = document.querySelector('a[onclick="showLogin()"]');
                if (loginLink) loginLink.click();
            });

            // Wait for login section to have active class
            await page.waitForFunction(() => {
                const loginSection = document.getElementById('loginSection');
                return loginSection && loginSection.classList.contains('active');
            }, { timeout: 3000 });
        }

        // Additional wait to ensure form is fully rendered
        await new Promise(resolve => setTimeout(resolve, 500));

    } catch (error) {
        console.log('Error ensuring login form:', error.message);
        // Fallback: try to show login form directly
        await page.evaluate(() => {
            if (typeof showLogin === 'function') showLogin();
        });
        await page.waitForFunction(() => {
            const loginSection = document.getElementById('loginSection');
            return loginSection && loginSection.classList.contains('active');
        }, { timeout: 3000 });
    }
}

async function testLoginFunctionality() {
    console.log('🚀 Starting Login Functionality Tests...\n');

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

        // Test 1: Valid Login with Email
        console.log('📝 Test 1: Valid Login with Email');
        try {
            await page.goto(fileUrl);
            await page.waitForSelector('#loginIdentifier');

            await page.type('#loginIdentifier', 'test@example.com');
            await page.type('#loginPassword', 'Password123');
            try {
                await page.click('button[type="submit"]');
            } catch (error) {
                console.log('Submit button click failed, trying alternative approach...');
                await new Promise(resolve => setTimeout(resolve, 500));
                // Alternative approach: use JavaScript to click
                await page.evaluate(() => {
                    const submitBtn = document.querySelector('button[type="submit"]');
                    if (submitBtn) submitBtn.click();
                });
            }

            await page.waitForSelector('#dashboardSection', { timeout: 5000 });

            const welcomeText = await page.$eval('h3', el => el.textContent);
            const userEmail = await page.$eval('#userEmail', el => el.textContent);

            const test1Result = {
                test: 'Valid Login with Email',
                status: welcomeText.includes('Test User') ? 'PASS' : 'FAIL',
                expected: 'Welcome, Test User!',
                actual: welcomeText,
                details: `Email displayed: ${userEmail}`
            };

            results.push(test1Result);
            console.log(`✅ ${test1Result.status}: ${test1Result.test}\n`);
        } catch (error) {
            console.log(`❌ Test 1 failed: ${error.message}`);
            results.push({
                test: 'Valid Login with Email',
                status: 'FAIL',
                expected: 'Successful login',
                actual: `Error: ${error.message}`,
                details: 'Test failed with exception'
            });
        }

        // Ensure login form is visible before screenshot
        await ensureLoginForm(page);
        await page.screenshot({ path: 'screenshots/login-valid-email.png', fullPage: true });

        // Small delay to ensure all elements are loaded
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Logout for next test - try multiple selectors and wait for button to be visible
        try {
            await page.waitForSelector('button[onclick="logout()"]', { visible: true, timeout: 3000 });
            await page.click('button[onclick="logout()"]');
            await page.waitForSelector('#loginSection', { timeout: 5000 });
        } catch (error) {
            console.log('Logout button click failed, trying alternative approach...');
            // Alternative: try to find the button by text content
            await page.evaluate(() => {
                const buttons = document.querySelectorAll('button');
                for (let button of buttons) {
                    if (button.textContent.includes('Logout')) {
                        button.click();
                        return;
                    }
                }
            });
            await page.waitForSelector('#loginSection', { timeout: 5000 });
        }

        // Test 2: Valid Login with Phone
        console.log('📝 Test 2: Valid Login with Phone');
        await ensureLoginForm(page);
        try {
            await page.waitForSelector('#loginIdentifier');

            await page.type('#loginIdentifier', '07501842260');
            await page.type('#loginPassword', 'Password123');
            try {
                await page.click('button[type="submit"]');
            } catch (error) {
                console.log('Submit button click failed, trying alternative approach...');
                await new Promise(resolve => setTimeout(resolve, 500));
                // Alternative approach: use JavaScript to click
                await page.evaluate(() => {
                    const submitBtn = document.querySelector('button[type="submit"]');
                    if (submitBtn) submitBtn.click();
                });
            }

            await page.waitForSelector('#dashboardSection', { timeout: 5000 });

            const userPhone = await page.$eval('#userPhone', el => el.textContent);

            const test2Result = {
                test: 'Valid Login with Phone',
                status: userPhone.includes('0750 184 2260') ? 'PASS' : 'FAIL',
                expected: '0750 184 2260',
                actual: userPhone,
                details: 'Phone number formatted correctly'
            };

            results.push(test2Result);
            console.log(`✅ ${test2Result.status}: ${test2Result.test}\n`);
        } catch (error) {
            console.log(`❌ Test 2 failed: ${error.message}`);
            results.push({
                test: 'Valid Login with Phone',
                status: 'FAIL',
                expected: 'Successful phone login',
                actual: `Error: ${error.message}`,
                details: 'Test failed with exception'
            });
        }

        // Ensure login form is visible before screenshot
        await ensureLoginForm(page);
        await page.screenshot({ path: 'screenshots/login-valid-phone.png', fullPage: true });

        // Logout for next test - with enhanced error handling
        try {
            await page.click('button[onclick="logout()"]');
            await page.waitForSelector('#loginSection', { timeout: 5000 });
        } catch (error) {
            console.log('Primary logout failed, trying alternative approach...');
            try {
                // Alternative approach 1: wait and try again
                await new Promise(resolve => setTimeout(resolve, 1000));
                await page.click('button[onclick="logout()"]');
                await page.waitForSelector('#loginSection', { timeout: 5000 });
            } catch (error2) {
                console.log('Alternative logout failed, using JavaScript execution...');
                // Alternative approach 2: use JavaScript to click
                await page.evaluate(() => {
                    const logoutBtn = document.querySelector('button[onclick="logout()"]');
                    if (logoutBtn) logoutBtn.click();
                });
                await page.waitForSelector('#loginSection', { timeout: 5000 });
            }
        }

        // Test 3: Invalid Email Format
        console.log('📝 Test 3: Invalid Email Format');
        await ensureLoginForm(page);
        await page.waitForSelector('#loginIdentifier');

        await page.type('#loginIdentifier', 'invalid-email');
        await page.type('#loginPassword', 'Password123');
        try {
                await page.click('button[type="submit"]');
            } catch (error) {
                console.log('Submit button click failed, trying alternative approach...');
                await new Promise(resolve => setTimeout(resolve, 500));
                // Alternative approach: use JavaScript to click
                await page.evaluate(() => {
                    const submitBtn = document.querySelector('button[type="submit"]');
                    if (submitBtn) submitBtn.click();
                });
            }

        await new Promise(resolve => setTimeout(resolve, 1000));

        const emailError = await page.$eval('#loginIdentifierError', el => el.textContent);

        const test3Result = {
            test: 'Invalid Email Format',
            status: emailError.includes('valid email') ? 'PASS' : 'FAIL',
            expected: 'Error message about invalid email',
            actual: emailError,
            details: 'Email validation working correctly'
        };

        results.push(test3Result);
        console.log(`✅ ${test3Result.status}: ${test3Result.test}\n`);

        // Ensure login form is visible before screenshot
        await ensureLoginForm(page);
        await page.screenshot({ path: 'screenshots/login-invalid-email.png', fullPage: true });

        // Test 4: Wrong Password
        console.log('📝 Test 4: Wrong Password');

        // Ensure we're on the login section
        try {
            await page.waitForSelector('#loginSection', { timeout: 3000 });
        } catch (error) {
            // Try to navigate back to login if needed
            await page.evaluate(() => {
                if (typeof showLogin === 'function') showLogin();
            });
            await page.waitForSelector('#loginSection', { timeout: 3000 });
        }

        await page.waitForSelector('#loginIdentifier');
        try {
            await page.click('#loginIdentifier');
        } catch (error) {
            // Fallback: use page.evaluate to focus the element
            await page.evaluate(() => {
                document.getElementById('loginIdentifier').focus();
            });
        }
        await page.keyboard.down('Control');
        await page.keyboard.press('a');
        await page.keyboard.up('Control');
        await page.keyboard.press('Backspace');
        await page.type('#loginIdentifier', 'test@example.com');

        try {
            await page.click('#loginPassword');
        } catch (error) {
            await page.evaluate(() => {
                document.getElementById('loginPassword').focus();
            });
        }
        await page.keyboard.down('Control');
        await page.keyboard.press('a');
        await page.keyboard.up('Control');
        await page.keyboard.press('Backspace');
        await page.type('#loginPassword', 'wrongpassword');
        try {
                await page.click('button[type="submit"]');
            } catch (error) {
                console.log('Submit button click failed, trying alternative approach...');
                await new Promise(resolve => setTimeout(resolve, 500));
                // Alternative approach: use JavaScript to click
                await page.evaluate(() => {
                    const submitBtn = document.querySelector('button[type="submit"]');
                    if (submitBtn) submitBtn.click();
                });
            }

        await new Promise(resolve => setTimeout(resolve, 1000));

        const loginMessage = await page.$eval('#loginMessage', el => el.textContent);

        const test4Result = {
            test: 'Wrong Password',
            status: loginMessage.includes('Invalid credentials') ? 'PASS' : 'FAIL',
            expected: 'Invalid credentials error message',
            actual: loginMessage,
            details: 'Password validation working correctly'
        };

        results.push(test4Result);
        console.log(`✅ ${test4Result.status}: ${test4Result.test}\n`);

        // Ensure login form is visible before screenshot
        await ensureLoginForm(page);
        await page.screenshot({ path: 'screenshots/login-wrong-password.png', fullPage: true });

        // Test 5: Account Lockout (3 failed attempts)
        console.log('📝 Test 5: Account Lockout After 3 Failed Attempts');
        await ensureLoginForm(page);

        for (let i = 1; i <= 3; i++) {
            await page.waitForSelector('#loginIdentifier');
            try {
                await page.click('#loginIdentifier');
            } catch (error) {
                await page.evaluate(() => {
                    document.getElementById('loginIdentifier').focus();
                });
            }
            await page.keyboard.down('Control');
            await page.keyboard.press('a');
            await page.keyboard.up('Control');
            await page.keyboard.press('Backspace');
            await page.type('#loginIdentifier', 'test@example.com');

            try {
                await page.click('#loginPassword');
            } catch (error) {
                await page.evaluate(() => {
                    document.getElementById('loginPassword').focus();
                });
            }
            await page.keyboard.down('Control');
            await page.keyboard.press('a');
            await page.keyboard.up('Control');
            await page.keyboard.press('Backspace');
            await page.type('#loginPassword', `wrongpassword${i}`);
            try {
                await page.click('button[type="submit"]');
            } catch (error) {
                console.log('Submit button click failed, trying alternative approach...');
                await new Promise(resolve => setTimeout(resolve, 500));
                // Alternative approach: use JavaScript to click
                await page.evaluate(() => {
                    const submitBtn = document.querySelector('button[type="submit"]');
                    if (submitBtn) submitBtn.click();
                });
            }
            await new Promise(resolve => setTimeout(resolve, 1000));
        }

        const lockoutMessage = await page.$eval('#loginMessage', el => el.textContent);

        const test5Result = {
            test: 'Account Lockout After 3 Failed Attempts',
            status: lockoutMessage.includes('locked') ? 'PASS' : 'FAIL',
            expected: 'Account locked message',
            actual: lockoutMessage,
            details: 'Account lockout mechanism working correctly'
        };

        results.push(test5Result);
        console.log(`✅ ${test5Result.status}: ${test5Result.test}\n`);

        // Ensure login form is visible before screenshot
        await ensureLoginForm(page);
        await page.screenshot({ path: 'screenshots/login-account-locked.png', fullPage: true });

        // Generate CSV report
        await utils.generateCSVReport(results, 'automated-test-results-login.csv');

        // Print summary
        console.log('\n📊 Test Summary:');
        console.log('='.repeat(50));
        if (results && results.length > 0) {
            results.forEach(result => {
                console.log(`${result.status === 'PASS' ? '✅' : '❌'} ${result.test}: ${result.status}`);
            });

            const passed = results.filter(r => r.status === 'PASS').length;
            const total = results.length;
            console.log(`\n🎯 Overall Result: ${passed}/${total} tests passed (${Math.round(passed/total*100)}%)`);

            if (passed === total) {
                console.log('🎉 All login tests passed successfully!');
            }
        } else {
            console.log('❌ No test results available');
        }

    } catch (error) {
        console.error('❌ Test Error:', error);
    } finally {
        // Generate CSV report even if tests failed
        if (results && results.length > 0) {
            try {
                await utils.generateCSVReport(results, 'automated-test-results-login.csv');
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
    testLoginFunctionality().catch(console.error);
}

module.exports = testLoginFunctionality;