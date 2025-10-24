const fs = require('fs');
const path = require('path');

// Create screenshots directory if it doesn't exist
function ensureScreenshotsDirectory() {
    const screenshotsDir = path.join(__dirname, '../screenshots');
    if (!fs.existsSync(screenshotsDir)) {
        fs.mkdirSync(screenshotsDir, { recursive: true });
    }
}

// Generate CSV report from test results
function generateCSVReport(results, filename) {
    const csvContent = convertToCSV(results);
    const filePath = path.join(__dirname, '../', filename);

    fs.writeFileSync(filePath, csvContent, 'utf8');
    console.log(`📄 CSV report generated: ${filePath}`);
}

// Convert test results to CSV format
function convertToCSV(results) {
    const headers = ['Test Name', 'Status', 'Expected Result', 'Actual Result', 'Details'];
    const csvRows = [headers.join(',')];

    results.forEach(result => {
        const row = [
            `"${result.test}"`,
            result.status,
            `"${result.expected}"`,
            `"${result.actual}"`,
            `"${result.details || ''}"`
        ];
        csvRows.push(row.join(','));
    });

    return csvRows.join('\n');
}

// Generate automated test script steps in CSV format (for assignment requirement)
function generateAutomatedTestStepsCSV(testName, steps, filename) {
    const headers = ['Command', 'Target', 'Value'];
    const csvRows = [headers.join(',')];

    steps.forEach(step => {
        const row = [
            step.command || '',
            step.target || '',
            `"${step.value || ''}"`
        ];
        csvRows.push(row.join(','));
    });

    const csvContent = csvRows.join('\n');
    const filePath = path.join(__dirname, '../', filename);

    fs.writeFileSync(filePath, csvContent, 'utf8');
    console.log(`📄 Automated test steps CSV generated: ${filePath}`);
}

// Test step definitions for login tests
function getLoginTestSteps() {
    return [
        { command: 'open', target: 'index.html', value: '' },
        { command: 'type', target: 'id=loginIdentifier', value: 'test@example.com' },
        { command: 'type', target: 'id=loginPassword', value: 'Password123' },
        { command: 'click', target: 'css=button[type="submit"]', value: '' },
        { command: 'waitForElementVisible', target: 'id=dashboardSection', value: '5000' },
        { command: 'verifyText', target: 'css=h3', value: 'Welcome, Test User!' },
        { command: 'screenshot', target: 'screenshots/login-success.png', value: '' }
    ];
}

// Test step definitions for registration tests
function getRegistrationTestSteps() {
    return [
        { command: 'open', target: 'index.html', value: '' },
        { command: 'click', target: 'link=Register', value: '' },
        { command: 'waitForElementVisible', target: 'id=registrationForm', value: '2000' },
        { command: 'type', target: 'id=regName', value: 'Automated Test User' },
        { command: 'type', target: 'id=regEmail', value: 'autotest@example.com' },
        { command: 'type', target: 'id=regPhone', value: '07501234567' },
        { command: 'type', target: 'id=regAge', value: '28' },
        { command: 'type', target: 'id=regPassword', value: 'AutoTest123' },
        { command: 'type', target: 'id=regConfirmPassword', value: 'AutoTest123' },
        { command: 'click', target: 'css=button[type="submit"]', value: '' },
        { command: 'waitForElementVisible', target: 'id=registrationMessage', value: '3000' },
        { command: 'verifyText', target: 'id=registrationMessage', value: 'Registration successful' },
        { command: 'screenshot', target: 'screenshots/registration-success.png', value: '' }
    ];
}

// Initialize test environment
function initializeTestEnvironment() {
    ensureScreenshotsDirectory();
    console.log('🔧 Test environment initialized');
    console.log('📁 Screenshots directory created/verified');
}

// Log test start
function logTestStart(testName) {
    console.log(`\n${'='.repeat(60)}`);
    console.log(`🧪 Starting Test: ${testName}`);
    console.log(`${'='.repeat(60)}`);
}

// Log test completion
function logTestCompletion(testName, results) {
    const passed = results.filter(r => r.status === 'PASS').length;
    const total = results.length;
    const percentage = Math.round((passed / total) * 100);

    console.log(`\n${'='.repeat(60)}`);
    console.log(`✅ Test Completed: ${testName}`);
    console.log(`📊 Results: ${passed}/${total} passed (${percentage}%)`);
    console.log(`${'='.repeat(60)}`);
}

// Generate comprehensive test report
function generateTestReport(allResults) {
    const report = {
        timestamp: new Date().toISOString(),
        summary: {
            total: allResults.length,
            passed: allResults.filter(r => r.status === 'PASS').length,
            failed: allResults.filter(r => r.status === 'FAIL').length
        },
        tests: allResults
    };

    const reportPath = path.join(__dirname, '../test-report.json');
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2), 'utf8');
    console.log(`📋 Comprehensive test report generated: ${reportPath}`);
}

// Export all utility functions
module.exports = {
    ensureScreenshotsDirectory,
    generateCSVReport,
    convertToCSV,
    generateAutomatedTestStepsCSV,
    getLoginTestSteps,
    getRegistrationTestSteps,
    initializeTestEnvironment,
    logTestStart,
    logTestCompletion,
    generateTestReport
};