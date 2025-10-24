# Manual Test Cases for Login and Registration System

## Test Execution Report Template

**Test Environment:**
- Browser: Chrome/Edge/Firefox
- URL: Local file (index.html)
- Date: [Test Date]
- Tester: [Your Name]

## Scenario 1: User Login

### Test Case LC-001: Valid Login with Email
**Objective:** Verify user can login successfully using valid email and password

**Test Steps:**
1. Open the application
2. Enter valid email: test@example.com
3. Enter valid password: Password123
4. Click "Login" button

**Expected Result:**
- User should be redirected to dashboard
- Success message should appear
- User information should be displayed on dashboard

**Actual Result:** [To be filled during testing]
**Status:** [PASS/FAIL]

---

### Test Case LC-002: Valid Login with Phone Number
**Objective:** Verify user can login successfully using valid phone number and password

**Test Steps:**
1. Open the application
2. Enter valid phone: 07501842260
3. Enter valid password: Password123
4. Click "Login" button

**Expected Result:**
- User should be redirected to dashboard
- Success message should appear
- User information should be displayed on dashboard

**Actual Result:** [To be filled during testing]
**Status:** [PASS/FAIL]

---

### Test Case LC-003: Invalid Email Format
**Objective:** Verify system rejects invalid email formats

**Test Steps:**
1. Open the application
2. Enter invalid email: test@.com
3. Enter valid password: Password123
4. Click "Login" button

**Expected Result:**
- Error message should appear
- User should not be logged in
- System should remain on login page

**Actual Result:** [To be filled during testing]
**Status:** [PASS/FAIL]

---

### Test Case LC-004: Invalid Phone Format
**Objective:** Verify system rejects invalid phone formats

**Test Steps:**
1. Open the application
2. Enter invalid phone: 123456789
3. Enter valid password: Password123
4. Click "Login" button

**Expected Result:**
- Error message should appear: "Please enter a valid Iraq phone number (07XX XXX XXXX)"
- User should not be logged in
- System should remain on login page

**Actual Result:** [To be filled during testing]
**Status:** [PASS/FAIL]

---

### Test Case LC-005: Wrong Password
**Objective:** Verify system rejects incorrect password

**Test Steps:**
1. Open the application
2. Enter valid email: test@example.com
3. Enter wrong password: WrongPassword123
4. Click "Login" button

**Expected Result:**
- Error message should appear
- User should not be logged in
- Remaining attempts counter should be shown

**Actual Result:** [To be filled during testing]
**Status:** [PASS/FAIL]

---

### Test Case LC-006: Empty Fields
**Objective:** Verify system rejects empty required fields

**Test Steps:**
1. Open the application
2. Leave email field empty
3. Leave password field empty
4. Click "Login" button

**Expected Result:**
- Error messages should appear for both fields
- User should not be logged in

**Actual Result:** [To be filled during testing]
**Status:** [PASS/FAIL]

---

### Test Case LC-007: Account Lockout After 3 Failed Attempts
**Objective:** Verify account gets locked after 3 consecutive failed login attempts

**Test Steps:**
1. Open the application
2. Enter valid email: test@example.com
3. Enter wrong password: WrongPass1
4. Click "Login" button
5. Repeat steps 2-4 two more times with different wrong passwords

**Expected Result:**
- After 3rd attempt, account should be locked
- Lockout message should appear
- User should not be able to attempt login for 30 minutes

**Actual Result:** [To be filled during testing]
**Status:** [PASS/FAIL]

---

### Test Case LC-008: Phone Number Auto-Formatting
**Objective:** Verify phone numbers are automatically formatted correctly

**Test Steps:**
1. Open the application
2. In login field, type: 07501842260
3. Observe the formatting

**Expected Result:**
- Phone number should be formatted as: 0750 123 4567

**Actual Result:** [To be filled during testing]
**Status:** [PASS/FAIL]

---

## Scenario 2: User Registration

### Test Case RC-001: Valid Registration
**Objective:** Verify user can register successfully with all valid information

**Test Steps:**
1. Open the application
2. Click "Register" link
3. Enter name: John Doe
4. Enter email: john.doe@example.com
5. Enter phone: 07501842260
6. Enter age: 25
7. Enter password: Password123
8. Enter confirm password: Password123
9. Click "Register" button

**Expected Result:**
- Success message should appear
- User should be redirected to login page
- New user should be saved in system

**Actual Result:** [To be filled during testing]
**Status:** [PASS/FAIL]

---

### Test Case RC-002: Email Already Exists
**Objective:** Verify system prevents registration with existing email

**Test Steps:**
1. Open the application
2. Click "Register" link
3. Enter name: John Smith
4. Enter existing email: test@example.com
5. Enter phone: 07701234567
6. Enter age: 25
7. Enter password: Password123
8. Enter confirm password: Password123
9. Click "Register" button

**Expected Result:**
- Error message should appear about existing email
- Registration should fail
- User should remain on registration page

**Actual Result:** [To be filled during testing]
**Status:** [PASS/FAIL]

---

### Test Case RC-003: Phone Number Already Exists
**Objective:** Verify system prevents registration with existing phone number

**Test Steps:**
1. Open the application
2. Click "Register" link
3. Enter name: Jane Smith
4. Enter email: jane.smith@example.com
5. Enter existing phone: 07501842260
6. Enter age: 25
7. Enter password: Password123
8. Enter confirm password: Password123
9. Click "Register" button

**Expected Result:**
- Error message should appear about existing phone
- Registration should fail
- User should remain on registration page

**Actual Result:** [To be filled during testing]
**Status:** [PASS/FAIL]

---

### Test Case RC-004: Invalid Email Format
**Objective:** Verify system rejects invalid email formats

**Test Steps:**
1. Open the application
2. Click "Register" link
3. Enter name: Test User
4. Enter invalid email: test@domain
5. Enter phone: 07501842260
6. Enter age: 25
7. Enter password: Password123
8. Enter confirm password: Password123
9. Click "Register" button

**Expected Result:**
- Error message should appear for email field
- Registration should fail

**Actual Result:** [To be filled during testing]
**Status:** [PASS/FAIL]

---

### Test Case RC-005: Invalid Phone Format
**Objective:** Verify system rejects invalid phone formats

**Test Steps:**
1. Open the application
2. Click "Register" link
3. Enter name: Test User
4. Enter email: test@example.com
5. Enter invalid phone: 1234567890
6. Enter age: 25
7. Enter password: Password123
8. Enter confirm password: Password123
9. Click "Register" button

**Expected Result:**
- Error message should appear for phone field
- Registration should fail

**Actual Result:** [To be filled during testing]
**Status:** [PASS/FAIL]

---

### Test Case RC-006: Age Below 18
**Objective:** Verify system rejects users under 18 years old

**Test Steps:**
1. Open the application
2. Click "Register" link
3. Enter name: Young User
4. Enter email: young@example.com
5. Enter phone: 07501842260
6. Enter age: 17
7. Enter password: Password123
8. Enter confirm password: Password123
9. Click "Register" button

**Expected Result:**
- Error message should appear for age field
- Registration should fail

**Actual Result:** [To be filled during testing]
**Status:** [PASS/FAIL]

---

### Test Case RC-007: Weak Password
**Objective:** Verify system rejects weak passwords

**Test Steps:**
1. Open the application
2. Click "Register" link
3. Enter name: Test User
4. Enter email: test@example.com
5. Enter phone: 07501842260
6. Enter age: 25
7. Enter weak password: weak
8. Enter confirm password: weak
9. Click "Register" button

**Expected Result:**
- Error message should appear for password field
- Registration should fail

**Actual Result:** [To be filled during testing]
**Status:** [PASS/FAIL]

---

### Test Case RC-008: Password Mismatch
**Objective:** Verify system rejects when passwords don't match

**Test Steps:**
1. Open the application
2. Click "Register" link
3. Enter name: Test User
4. Enter email: test@example.com
5. Enter phone: 07501842260
6. Enter age: 25
7. Enter password: Password123
8. Enter different confirm password: Password456
9. Click "Register" button

**Expected Result:**
- Error message should appear for confirm password field
- Registration should fail

**Actual Result:** [To be filled during testing]
**Status:** [PASS/FAIL]

---

### Test Case RC-009: Empty Required Fields
**Objective:** Verify system rejects empty required fields

**Test Steps:**
1. Open the application
2. Click "Register" link
3. Leave all fields empty
4. Click "Register" button

**Expected Result:**
- Error messages should appear for all required fields
- Registration should fail

**Actual Result:** [To be filled during testing]
**Status:** [PASS/FAIL]

---

### Test Case RC-010: Short Name
**Objective:** Verify system rejects names shorter than 2 characters

**Test Steps:**
1. Open the application
2. Click "Register" link
3. Enter short name: A
4. Enter email: test@example.com
5. Enter phone: 07501842260
6. Enter age: 25
7. Enter password: Password123
8. Enter confirm password: Password123
9. Click "Register" button

**Expected Result:**
- Error message should appear for name field
- Registration should fail

**Actual Result:** [To be filled during testing]
**Status:** [PASS/FAIL]

---

## Test Execution Summary

**Total Test Cases:** 18
**Passed:** [Number]
**Failed:** [Number]
**Pass Rate:** [Percentage]%

**Defects Found:**
1. [Defect 1 description]
2. [Defect 2 description]
3. [Defect 3 description]

**Screenshots Required:**
- [Screenshot of successful login test]
- [Screenshot of successful registration test]
- [Screenshot of failed validation test]

**Recommendations:**
1. [Recommendation 1]
2. [Recommendation 2]
3. [Recommendation 3]