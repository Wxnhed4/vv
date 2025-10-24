# 🚀 Getting Started - Complete Testing Workflow

## 📋 Quick Start Guide
Follow these steps to complete your software testing assignment from start to finish.

### 📋 Phase 1: System Check (5 minutes)

**Step 1: Check if Node.js is installed**
1. Press `Windows Key + R`, type `cmd`, press Enter
2. In the Command Prompt window, type: `node --version`
3. **If you see a version number** (like v18.x.x): ✅ You're ready! Skip to Phase 2
4. **If you see "command not found"**: Install Node.js from https://nodejs.org first, then restart your computer

### 📋 Phase 2: Manual Testing (20 minutes)

**Step 2: Test your web application**
1. Navigate to `C:\Users\N1 Tech\desktop\vv\`
2. Double-click `index.html` (opens in Chrome browser)
3. **Test basic functionality:**
   - **Login with email:** `test@example.com`, Password `Password123`
   - **Login with phone:** `07501842260`, Password `Password123`
   - **Try registration** with your own details
   - **Enable Developer Mode** (checkbox) if you get locked out during testing!

**Step 3: Execute manual test cases**
1. Open `Manual_Test_Cases.md`
2. Work through the 18 test cases listed
3. **Take screenshots of at least 3 tests** (2 that pass, 1 that fails)
4. Reference `Test_Execution_Report.md` for expected results

### 📋 Phase 3: Automated Testing Setup (15 minutes)

**Step 4: Install Puppeteer**
1. Open Command Prompt (search "cmd" in Windows)
2. Navigate to your project folder:
   ```bash
   cd "C:\Users\N1 Tech\desktop\vv"
   ```
3. Install Puppeteer:
   ```bash
   npm install puppeteer
   ```
4. **Wait for installation** (first time takes 2-5 minutes)

### 📋 Phase 4: Run Automated Tests (10 minutes)

**Step 5: Execute all automated tests**
1. In the same Command Prompt window, type:
   ```bash
   npm test
   ```
2. **Watch Chrome open automatically** and run the tests!
3. Screenshots and CSV files will be created automatically

**Alternative commands (optional):**
```bash
# Run only login tests
npm run test:login

# Run only registration tests
npm run test:registration

# Run only validation tests
npm run test:validation
```

### 📋 Phase 5: Collect Assignment Files (5 minutes)

**Step 6: Gather everything for submission**

**What you'll have:**
- ✅ **Manual testing screenshots** (you took these in Phase 2)
- ✅ **CSV files** (generated automatically in project folder)
- ✅ **Automated test screenshots** (in new `screenshots/` folder)
- ✅ **All documentation files** (already completed)
- ✅ **Web application files** (index.html, styles.css, script.js)

**Files to submit:**
1. All markdown files:
   - `Manual_Test_Cases.md`
   - `Test_Execution_Report.md`
   - `Analysis_Report.md`
   - `Puppeteer_Setup_Guide.md`

2. Generated CSV files (created automatically):
   - `automated-test-results-login.csv`
   - `automated-test-results-registration.csv`
   - `automated-test-results-validation.csv`
   - `automated-test-steps-validation.csv`

3. Screenshots:
   - Your manual testing screenshots
   - All automated test screenshots from `screenshots/` folder

4. Web application files:
   - `index.html`
   - `styles.css`
   - `script.js`

## 🎯 Expected Timeline: **1 Hour Total**
- System check & manual testing: 30 minutes
- Automated testing setup: 15 minutes
- Running automated tests: 10 minutes
- Organizing deliverables: 5 minutes

## 🌟 Success Indicators
- ✅ All 18 manual test cases documented with screenshots
- ✅ Automated tests run without errors
- ✅ CSV files generated successfully
- ✅ Screenshots folder contains all test scenario images
- ✅ Analysis report mentions your Puppeteer experience

## 🚨 Troubleshooting

**Problem: "npm command not found"**
- **Solution:** Install Node.js from https://nodejs.org first, then restart your computer

**Problem: "Access denied" or permission errors**
- **Solution:** Run Command Prompt as Administrator (right-click Command Prompt, select "Run as administrator")

**Problem: Tests fail or can't find files**
- **Solution:** Make sure you're in the correct folder:
  ```bash
  cd "C:\Users\N1 Tech\desktop\vv"
  ```

**Problem: Puppeteer installation takes too long**
- **Solution:** First-time installation downloads Chrome, be patient (2-5 minutes)

**Problem: Tests run but no screenshots are saved**
- **Solution:** Check if a `screenshots/` folder was created in your project directory

## 🎯 Assignment Success Checklist
- [ ] Node.js installed and working
- [ ] Manual testing completed with screenshots
- [ ] All 18 test cases documented
- [ ] Puppeteer installed successfully
- [ ] Automated tests executed without errors
- [ ] CSV files generated
- [ ] All screenshots collected
- [ ] Documentation reviewed and personalized
- [ ] All files organized for submission

## 🚀 You're Ready to Start!
**Begin with Step 1 - check if Node.js is installed, then proceed through each phase systematically.**

Good luck with your assignment! 🎉

---

**Need Help?**
- Check the `Puppeteer_Setup_Guide.md` for detailed Puppeteer instructions
- Review `README_Assignment_Deliverables.md` for complete file list
- All files are already created and ready for you to use