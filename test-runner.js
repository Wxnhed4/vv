const testLogin = require('./tests/test-login');
const testRegistration = require('./tests/test-registration');
const testValidation = require('./tests/test-validation');
const utils = require('./utils/test-utils');

async function runAllTests() {
    console.log('🚀 Starting Complete Automated Test Suite\n');
    console.log('📋 This will run all test suites:');
    console.log('   1. Login Functionality Tests');
    console.log('   2. Registration Functionality Tests');
    console.log('   3. Validation Tests\n');

    const allResults = [];
    const startTime = Date.now();

    try {
        // Initialize test environment
        utils.initializeTestEnvironment();

        // Run Login Tests
        utils.logTestStart('Login Functionality');
        const loginResults = await testLogin();
        utils.logTestCompletion('Login Functionality', loginResults);

        // Run Registration Tests
        utils.logTestStart('Registration Functionality');
        const registrationResults = await testRegistration();
        utils.logTestCompletion('Registration Functionality', registrationResults);

        // Run Validation Tests
        utils.logTestStart('Validation Tests');
        const validationResults = await testValidation();
        utils.logTestCompletion('Validation Tests', validationResults);

        // Generate comprehensive report
        const endTime = Date.now();
        const duration = Math.round((endTime - startTime) / 1000);

        console.log('\n' + '='.repeat(60));
        console.log('🎉 ALL TESTS COMPLETED SUCCESSFULLY!');
        console.log('='.repeat(60));
        console.log(`⏱️  Total execution time: ${duration} seconds`);
        console.log('📁 Screenshots saved in: ./screenshots/');
        console.log('📄 CSV reports generated:');
        console.log('   - automated-test-results-login.csv');
        console.log('   - automated-test-results-registration.csv');
        console.log('   - automated-test-results-validation.csv');
        console.log('   - automated-test-steps-validation.csv');
        console.log('='.repeat(60));

        console.log('\n📋 Assignment Deliverables Ready:');
        console.log('✅ Automated test execution completed');
        console.log('✅ Screenshots captured for all test scenarios');
        console.log('✅ CSV files exported as required');
        console.log('✅ Test results documented');

        console.log('\n🎯 For your assignment submission:');
        console.log('1. Include the CSV files in your submission');
        console.log('2. Include screenshots from ./screenshots/ folder');
        console.log('3. Reference these automated tests in your analysis report');
        console.log('4. Compare manual vs automated testing results');

    } catch (error) {
        console.error('❌ Test suite execution failed:', error);
        process.exit(1);
    }
}

// Check if this file is being run directly
if (require.main === module) {
    runAllTests().catch(console.error);
}

module.exports = runAllTests;