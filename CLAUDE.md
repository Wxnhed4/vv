# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a comprehensive software testing project demonstrating manual and automated testing methodologies for a login/registration web application. The project serves as an academic assignment showcasing modern web testing practices using Puppeteer browser automation.

## Core Architecture

- **Frontend Application**: Single-page HTML/CSS/JavaScript web application with login/registration functionality
- **Automated Testing Suite**: Puppeteer-based test framework with 18 automated test scenarios
- **Documentation Suite**: Complete markdown documentation covering all aspects of the project
- **Export System**: Automated CSV report generation and screenshot capture

## Development Commands

```bash
# Run all automated tests
npm test
# Equivalent: node test-runner.js

# Run specific test suites
npm run test:login         # Login tests only (7 scenarios)
npm run test:registration  # Registration tests only (6 scenarios)
npm run test:validation    # Validation tests only (5 scenarios)

# Install Puppeteer dependency
npm run install-deps
```

## Testing Workflow

### Manual Testing
1. Open `index.html` in Chrome browser
2. Enable Developer Mode (bypasses lockout mechanism)
3. Execute manual test cases from `Manual_Test_Cases.md`
4. Document results in `Test_Execution_Report.md`

### Automated Testing
1. Ensure Puppeteer is installed (`npm run install-deps`)
2. Run `npm test` for comprehensive test suite execution
3. Automatic screenshots saved to `screenshots/` directory
4. CSV reports generated with detailed test results
5. Use specific test commands for targeted testing

## Key Features

### Web Application
- **Authentication**: Email or Iraqi phone number (0750, 0770, 0780, 0790 prefixes)
- **Smart Formatting**: Auto-formats phone numbers to 07XX XXX XXXX pattern
- **Security**: Account lockout after 3 failed attempts with developer mode override
- **Validation**: Real-time form validation with visual feedback
- **Age Verification**: 18+ requirement enforcement
- **Password Security**: Comprehensive password strength requirements

### Testing Framework
- **Headless Automation**: Puppeteer controls Chrome browser programmatically
- **Test Organization**: Modular structure with separation of concerns
- **Evidence Capture**: Automatic screenshots at key test points
- **Data Export**: Structured CSV results for analysis
- **Test Isolation**: Proper cleanup and setup procedures

## File Structure

```
├── index.html              # Main web application
├── script.js               # Client-side logic and validation
├── styles.css              # Modern responsive styling
├── test-runner.js          # Main test orchestrator
├── utils/
│   └── test-utils.js       # Shared utilities and CSV export
├── tests/
│   ├── test-login.js       # 7 login test scenarios
│   ├── test-registration.js # 6 registration scenarios
│   └── test-validation.js   # 5 validation scenarios
└── documentation/
    ├── README_Assignment_Deliverables.md
    ├── GETTING_STARTED.md
    ├── Analysis_Report.md
    ├── Manual_Test_Cases.md
    └── Test_Execution_Report.md
```

## Development Notes

### Iraqi Phone Number Validation
- Supports prefixes: 0750, 0770, 0780, 0790
- Auto-formats input to standardized pattern
- Comprehensive input validation and error handling

### Developer Mode
- Bypasses 3-attempt account lockout mechanism
- Displays real-time failed attempts counter
- Essential for uninterrupted testing
- Accessible via developer console

### Test Data Management
- localStorage-based user persistence
- Pre-populated test accounts for consistency
- Failed attempts tracking with reset capability

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Testing**: Puppeteer v24.26.1, Node.js runtime
- **Data Export**: CSV generation with structured test results
- **Browser**: Chrome (controlled via Puppeteer)
- **Validation**: Real-time form validation with visual feedback

## Assignment Context

This project represents a comprehensive academic assignment demonstrating:
- Comparative analysis of manual vs automated testing approaches
- Professional web testing methodologies
- Complete documentation and deliverables package
- Modern browser automation techniques with Puppeteer

The deliverables include source code, 18 manual test cases, 18 automated test scenarios, 2800-word analysis report, and complete documentation suite suitable for academic submission.

