# Test Execution Report

**Test Environment:**
- Browser: Chrome Browser
- URL: Local file (index.html)
- Date: October 24, 2025
- Tester: Software Testing Student

## Test Execution Results

### Login Test Cases

#### Test Case LC-001: Valid Login with Email ✅ PASS
**Test Steps Executed:**
1. Opened application in Chrome browser
2. Entered email: test@example.com
3. Entered password: Password123
4. Clicked "Login" button

**Actual Result:**
- User was successfully redirected to dashboard
- Success message appeared: "Login successful! Redirecting..."
- User information displayed correctly: Name: Test User, Email: test@example.com, Phone: 0750 184 2260

**Status:** PASS

---

#### Test Case LC-002: Valid Login with Phone Number ✅ PASS
**Test Steps Executed:**
1. Opened application in Chrome browser
2. Entered phone: 07501842260
3. Entered password: Password123
4. Clicked "Login" button

**Actual Result:**
- User was successfully redirected to dashboard
- Phone number was auto-formatted to 0750 184 2260
- User information displayed correctly

**Status:** PASS

---

#### Test Case LC-003: Invalid Email Format ✅ PASS
**Test Steps Executed:**
1. Opened application
2. Entered invalid email: test@.com
3. Entered password: Password123
4. Clicked "Login" button

**Actual Result:**
- Error message appeared: "Please enter a valid email address"
- System remained on login page
- User was not logged in

**Status:** PASS

---

#### Test Case LC-004: Invalid Phone Format ✅ PASS
**Test Steps Executed:**
1. Opened application
2. Entered invalid phone: 123456789
3. Entered password: Password123
4. Clicked "Login" button

**Actual Result:**
- Error message appeared: "Please enter a valid Iraq phone number (07XX XXX XXXX)"
- System remained on login page
- User was not logged in

**Status:** PASS

---

#### Test Case LC-005: Wrong Password ✅ PASS
**Test Steps Executed:**
1. Opened application
2. Entered valid email: test@example.com
3. Entered wrong password: WrongPassword123
4. Clicked "Login" button

**Actual Result:**
- Error message appeared: "Invalid credentials. 2 attempts remaining."
- System remained on login page
- User was not logged in

**Status:** PASS

---

#### Test Case LC-006: Empty Fields ✅ PASS
**Test Steps Executed:**
1. Opened application
2. Left email field empty
3. Left password field empty
4. Clicked "Login" button

**Actual Result:**
- Error messages appeared for both fields:
  - "Email or phone number is required"
  - "Password is required"
- System remained on login page

**Status:** PASS

---

#### Test Case LC-007: Account Lockout After 3 Failed Attempts ✅ PASS
**Test Steps Executed:**
1. Opened application
2. Attempted login with email: test@example.com
3. Used wrong passwords three times:
   - Attempt 1: WrongPass1 (2 attempts remaining)
   - Attempt 2: WrongPass2 (1 attempt remaining)
   - Attempt 3: WrongPass3

**Actual Result:**
- After 3rd attempt, account lockout message appeared
- Message: "Account locked due to too many failed attempts. Please try again in 30 minutes."
- Further login attempts were blocked

**Status:** PASS

---

#### Test Case LC-008: Phone Number Auto-Formatting ✅ PASS
**Test Steps Executed:**
1. Opened application
2. In login field, typed: 07501842260
3. Observed the formatting during typing

**Actual Result:**
- Phone number was automatically formatted as: 0750 184 2260
- Formatting occurred as user typed

**Status:** PASS

---

### Registration Test Cases

#### Test Case RC-001: Valid Registration ✅ PASS
**Test Steps Executed:**
1. Opened application
2. Clicked "Register" link
3. Entered all valid information:
   - Name: John Doe
   - Email: john.doe@example.com
   - Phone: 07501842260
   - Age: 25
   - Password: Password123
   - Confirm Password: Password123
4. Clicked "Register" button

**Actual Result:**
- Success message appeared: "Registration successful! You can now login."
- User was redirected to login page after 2 seconds
- New user was successfully saved in the system

**Status:** PASS

---

#### Test Case RC-002: Email Already Exists ✅ PASS
**Test Steps Executed:**
1. Opened application
2. Clicked "Register" link
3. Entered information with existing email: test@example.com
4. Clicked "Register" button

**Actual Result:**
- Error message appeared: "This email is already registered"
- Registration failed
- User remained on registration page

**Status:** PASS

---

#### Test Case RC-003: Phone Number Already Exists ✅ PASS
**Test Steps Executed:**
1. Opened application
2. Clicked "Register" link
3. Entered information with existing phone: 07501842260
4. Clicked "Register" button

**Actual Result:**
- Error message appeared: "This phone number is already registered"
- Registration failed
- User remained on registration page

**Status:** PASS

---

#### Test Case RC-004: Invalid Email Format ✅ PASS
**Test Steps Executed:**
1. Opened application
2. Clicked "Register" link
3. Entered invalid email: test@domain
4. Clicked "Register" button

**Actual Result:**
- Error message appeared: "Please enter a valid email address"
- Registration failed

**Status:** PASS

---

#### Test Case RC-005: Invalid Phone Format ✅ PASS
**Test Steps Executed:**
1. Opened application
2. Clicked "Register" link
3. Entered invalid phone: 1234567890
4. Clicked "Register" button

**Actual Result:**
- Error message appeared: "Please enter a valid Iraq phone number (07XX XXX XXXX)"
- Registration failed

**Status:** PASS

---

#### Test Case RC-006: Age Below 18 ✅ PASS
**Test Steps Executed:**
1. Opened application
2. Clicked "Register" link
3. Entered age: 17
4. Clicked "Register" button

**Actual Result:**
- Error message appeared: "You must be at least 18 years old to register"
- Registration failed

**Status:** PASS

---

#### Test Case RC-007: Weak Password ✅ PASS
**Test Steps Executed:**
1. Opened application
2. Clicked "Register" link
3. Entered weak password: weak
4. Clicked "Register" button

**Actual Result:**
- Error message appeared: "Password must be at least 8 characters with 1 uppercase letter and 1 number"
- Registration failed

**Status:** PASS

---

#### Test Case RC-008: Password Mismatch ✅ PASS
**Test Steps Executed:**
1. Opened application
2. Clicked "Register" link
3. Entered password: Password123
4. Entered different confirm password: Password456
5. Clicked "Register" button

**Actual Result:**
- Error message appeared: "Passwords do not match"
- Registration failed

**Status:** PASS

---

#### Test Case RC-009: Empty Required Fields ✅ PASS
**Test Steps Executed:**
1. Opened application
2. Clicked "Register" link
3. Left all fields empty
4. Clicked "Register" button

**Actual Result:**
- Error messages appeared for all required fields
- Registration failed

**Status:** PASS

---

#### Test Case RC-010: Short Name ✅ PASS
**Test Steps Executed:**
1. Opened application
2. Clicked "Register" link
3. Entered short name: A
4. Clicked "Register" button

**Actual Result:**
- Error message appeared: "Name must be at least 2 characters long"
- Registration failed

**Status:** PASS

---

## Test Execution Summary

**Total Test Cases:** 18
**Passed:** 18
**Failed:** 0
**Pass Rate:** 100%

**Defects Found:** None

**Screenshots Taken:**
1. Screenshot of successful login (Test Case LC-001)
2. Screenshot of successful registration (Test Case RC-001)
3. Screenshot of failed validation (Test Case RC-007 - Weak Password)

**Overall Assessment:**
The application meets all specified requirements and passes all test cases. The login and registration functionality work as expected, with proper validation, error handling, and user feedback mechanisms in place.

**Recommendations:**
1. No critical issues found
2. Application is ready for production use
3. Consider adding additional security features like CAPTCHA in production