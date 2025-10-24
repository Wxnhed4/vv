// Mock database - in real app this would be server-side
let users = JSON.parse(localStorage.getItem('users')) || [];
let failedAttempts = JSON.parse(localStorage.getItem('failedAttempts')) || {};
let lockedAccounts = JSON.parse(localStorage.getItem('lockedAccounts')) || {};

// Add some test users
if (users.length === 0) {
    users = [
        {
            name: 'Test User',
            email: 'test@example.com',
            phone: '07501842260',
            age: 25,
            password: 'Password123'
        },
        {
            name: 'Jane Smith',
            email: 'jane@example.com',
            phone: '07701234567',
            age: 30,
            password: 'SecurePass123'
        },
        {
            name: 'Ahmed Hassan',
            email: 'ahmed@example.com',
            phone: '07809876543',
            age: 28,
            password: 'Iraq789'
        },
        {
            name: 'Fatima Ali',
            email: 'fatima@example.com',
            phone: '07901234567',
            age: 22,
            password: 'Fatima123'
        }
    ];
    localStorage.setItem('users', JSON.stringify(users));
}

// Phone number formatting and validation
function formatPhoneNumber(input) {
    // Remove all non-digits
    let phoneNumber = input.replace(/\D/g, '');

    // Limit to 11 digits
    if (phoneNumber.length > 11) {
        phoneNumber = phoneNumber.substring(0, 11);
    }

    // Format as 07XX XXX XXXX (4 digits, space, 3 digits, space, 4 digits)
    if (phoneNumber.length > 4) {
        phoneNumber = phoneNumber.substring(0, 4) + ' ' + phoneNumber.substring(4);
    }
    if (phoneNumber.length > 8) {
        phoneNumber = phoneNumber.substring(0, 8) + ' ' + phoneNumber.substring(8);
    }

    return phoneNumber;
}

// Validate Iraq phone number
function validateIraqPhone(phone) {
    const cleanedPhone = phone.replace(/\D/g, '');
    // Correct Iraqi format: 0750, 0770, 0780, or 0790 followed by 7 digits (total 11 digits)
    const phonePattern = /^(0750|0770|0780|0790)\d{7}$/;
    return phonePattern.test(cleanedPhone);
}

// Email validation
function validateEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

// Password validation
function validatePassword(password) {
    // At least 8 characters, 1 uppercase, 1 number
    const passwordPattern = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
    return passwordPattern.test(password);
}

// Calculate age from birthdate
function calculateAge(birthDate) {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
    }

    return age;
}

// Show/hide sections
function showRegistration() {
    document.getElementById('loginSection').classList.remove('active');
    document.getElementById('registrationSection').classList.add('active');
    document.getElementById('dashboardSection').classList.remove('active');
    clearAllMessages();
}

function showLogin() {
    document.getElementById('loginSection').classList.add('active');
    document.getElementById('registrationSection').classList.remove('active');
    document.getElementById('dashboardSection').classList.remove('active');
    clearAllMessages();
}

function showDashboard() {
    document.getElementById('loginSection').classList.remove('active');
    document.getElementById('registrationSection').classList.remove('active');
    document.getElementById('dashboardSection').classList.add('active');
}

function logout() {
    showLogin();
    clearAllMessages();
    // Clear login form
    document.getElementById('loginForm').reset();
}

// Clear all error messages
function clearAllMessages() {
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(msg => msg.textContent = '');

    const messages = document.querySelectorAll('.message');
    messages.forEach(msg => {
        msg.className = 'message';
        msg.style.display = 'none';
    });

    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.classList.remove('error', 'success');
    });
}

// Show message
function showMessage(elementId, message, type) {
    const messageElement = document.getElementById(elementId);
    messageElement.textContent = message;
    messageElement.className = `message ${type}`;
    messageElement.style.display = 'block';
}

// Check if account is locked
function isAccountLocked(identifier) {
    // Check if developer mode is enabled
    if (document.getElementById('developerMode').checked) {
        return false; // Bypass lockout in developer mode
    }

    const lockInfo = lockedAccounts[identifier];
    if (!lockInfo) return false;

    const lockTime = new Date(lockInfo.lockTime);
    const now = new Date();
    const timeDiff = now - lockTime;

    // Lock for 30 minutes
    if (timeDiff > 30 * 60 * 1000) {
        delete lockedAccounts[identifier];
        delete failedAttempts[identifier];
        localStorage.setItem('lockedAccounts', JSON.stringify(lockedAccounts));
        localStorage.setItem('failedAttempts', JSON.stringify(failedAttempts));
        return false;
    }

    return true;
}

// Record failed login attempt
function recordFailedAttempt(identifier) {
    if (!failedAttempts[identifier]) {
        failedAttempts[identifier] = 0;
    }

    failedAttempts[identifier]++;

    if (failedAttempts[identifier] >= 3) {
        lockedAccounts[identifier] = {
            lockTime: new Date().toISOString()
        };
        localStorage.setItem('lockedAccounts', JSON.stringify(lockedAccounts));
        return true; // Account is now locked
    }

    localStorage.setItem('failedAttempts', JSON.stringify(failedAttempts));
    return false;
}

// Login form handling
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    clearAllMessages();

    const identifier = document.getElementById('loginIdentifier').value.trim();
    const password = document.getElementById('loginPassword').value;
    let isValid = true;

    // Check if account is locked
    if (isAccountLocked(identifier)) {
        showMessage('loginMessage', 'Account is locked due to too many failed attempts. Please try again in 30 minutes.', 'error');
        return;
    }

    // Validate identifier (email or phone)
    if (!identifier) {
        document.getElementById('loginIdentifier').classList.add('error');
        document.getElementById('loginIdentifierError').textContent = 'Email or phone number is required';
        isValid = false;
    } else if (identifier.includes('@')) {
        if (!validateEmail(identifier)) {
            document.getElementById('loginIdentifier').classList.add('error');
            document.getElementById('loginIdentifierError').textContent = 'Please enter a valid email address';
            isValid = false;
        }
    } else {
        if (!validateIraqPhone(identifier)) {
            document.getElementById('loginIdentifier').classList.add('error');
            document.getElementById('loginIdentifierError').textContent = 'Please enter a valid Iraq phone number (07XX XXX XXXX)';
            isValid = false;
        }
    }

    // Validate password
    if (!password) {
        document.getElementById('loginPassword').classList.add('error');
        document.getElementById('loginPasswordError').textContent = 'Password is required';
        isValid = false;
    }

    if (!isValid) return;

    // Find user
    const user = users.find(u =>
        (u.email === identifier || u.phone.replace(/\D/g, '') === identifier.replace(/\D/g, '')) &&
        u.password === password
    );

    if (user) {
        // Successful login
        failedAttempts[identifier] = 0;
        localStorage.setItem('failedAttempts', JSON.stringify(failedAttempts));

        // Show dashboard
        document.getElementById('userName').textContent = user.name;
        document.getElementById('userEmail').textContent = user.email;
        document.getElementById('userPhone').textContent = formatPhoneNumber(user.phone);
        document.getElementById('userAge').textContent = user.age;

        showMessage('loginMessage', 'Login successful! Redirecting...', 'success');

        setTimeout(() => {
            showDashboard();
        }, 1500);
    } else {
        // Failed login
        const isLocked = recordFailedAttempt(identifier);

        if (isLocked) {
            showMessage('loginMessage', 'Account locked due to too many failed attempts. Please try again in 30 minutes.', 'error');
        } else {
            const remaining = 3 - failedAttempts[identifier];
            showMessage('loginMessage', `Invalid credentials. ${remaining} attempts remaining.`, 'error');
        }

        document.getElementById('loginPassword').classList.add('error');
    }
});

// Registration form handling
document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    clearAllMessages();

    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const phone = document.getElementById('regPhone').value.trim();
    const age = parseInt(document.getElementById('regAge').value);
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;

    let isValid = true;

    // Validate name
    if (!name || name.length < 2) {
        document.getElementById('regName').classList.add('error');
        document.getElementById('regNameError').textContent = 'Name must be at least 2 characters long';
        isValid = false;
    }

    // Validate email
    if (!validateEmail(email)) {
        document.getElementById('regEmail').classList.add('error');
        document.getElementById('regEmailError').textContent = 'Please enter a valid email address';
        isValid = false;
    } else {
        // Check if email already exists
        const existingUser = users.find(u => u.email === email);
        if (existingUser) {
            document.getElementById('regEmail').classList.add('error');
            document.getElementById('regEmailError').textContent = 'This email is already registered';
            isValid = false;
        }
    }

    // Validate phone
    if (!validateIraqPhone(phone)) {
        document.getElementById('regPhone').classList.add('error');
        document.getElementById('regPhoneError').textContent = 'Please enter a valid Iraq phone number (07XX XXX XXXX)';
        isValid = false;
    } else {
        // Check if phone already exists
        const cleanedPhone = phone.replace(/\D/g, '');
        const existingUser = users.find(u => u.phone.replace(/\D/g, '') === cleanedPhone);
        if (existingUser) {
            document.getElementById('regPhone').classList.add('error');
            document.getElementById('regPhoneError').textContent = 'This phone number is already registered';
            isValid = false;
        }
    }

    // Validate age
    if (isNaN(age) || age < 18) {
        document.getElementById('regAge').classList.add('error');
        document.getElementById('regAgeError').textContent = 'You must be at least 18 years old to register';
        isValid = false;
    }

    // Validate password
    if (!validatePassword(password)) {
        document.getElementById('regPassword').classList.add('error');
        document.getElementById('regPasswordError').textContent = 'Password must be at least 8 characters with 1 uppercase letter and 1 number';
        isValid = false;
    }

    // Validate password confirmation
    if (password !== confirmPassword) {
        document.getElementById('regConfirmPassword').classList.add('error');
        document.getElementById('regConfirmPasswordError').textContent = 'Passwords do not match';
        isValid = false;
    }

    if (!isValid) return;

    // Create new user
    const newUser = {
        name,
        email,
        phone: phone.replace(/\D/g, ''),
        age,
        password
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    showMessage('registrationMessage', 'Registration successful! You can now login.', 'success');

    // Clear form
    document.getElementById('registrationForm').reset();

    // Redirect to login after 2 seconds
    setTimeout(() => {
        showLogin();
    }, 2000);
});

// Phone number formatting on input
document.getElementById('regPhone').addEventListener('input', function(e) {
    const formatted = formatPhoneNumber(e.target.value);
    e.target.value = formatted;
});

document.getElementById('loginIdentifier').addEventListener('input', function(e) {
    const value = e.target.value;
    // Format if it looks like a phone number
    if (/^\d+$/.test(value) || /^\d{4}\s\d{3}\s\d{4}$/.test(value)) {
        const formatted = formatPhoneNumber(value);
        e.target.value = formatted;
    }
});

// Real-time validation feedback
document.getElementById('regEmail').addEventListener('blur', function() {
    if (this.value && !validateEmail(this.value)) {
        this.classList.add('error');
        document.getElementById('regEmailError').textContent = 'Please enter a valid email address';
    } else if (this.value) {
        this.classList.remove('error');
        this.classList.add('success');
        document.getElementById('regEmailError').textContent = '';
    }
});

document.getElementById('regPassword').addEventListener('blur', function() {
    if (this.value && !validatePassword(this.value)) {
        this.classList.add('error');
        document.getElementById('regPasswordError').textContent = 'Password must be at least 8 characters with 1 uppercase letter and 1 number';
    } else if (this.value) {
        this.classList.remove('error');
        this.classList.add('success');
        document.getElementById('regPasswordError').textContent = '';
    }
});

document.getElementById('regConfirmPassword').addEventListener('blur', function() {
    const password = document.getElementById('regPassword').value;
    if (this.value && this.value !== password) {
        this.classList.add('error');
        document.getElementById('regConfirmPasswordError').textContent = 'Passwords do not match';
    } else if (this.value && this.value === password) {
        this.classList.remove('error');
        this.classList.add('success');
        document.getElementById('regConfirmPasswordError').textContent = '';
    }
});

// Developer mode functionality
function updateDeveloperControls() {
    const developerMode = document.getElementById('developerMode');
    const developerControls = document.getElementById('developerControls');
    const formContainer = document.querySelector('.form-container');

    if (developerMode.checked) {
        developerControls.style.display = 'block';
        formContainer.classList.add('developer-mode');
        updateFailedAttemptsDisplay();
    } else {
        developerControls.style.display = 'none';
        formContainer.classList.remove('developer-mode');
    }
}

function updateFailedAttemptsDisplay() {
    const identifier = document.getElementById('loginIdentifier').value.trim();
    const failedAttemptsCount = document.getElementById('failedAttemptsCount');

    if (identifier && failedAttempts[identifier]) {
        failedAttemptsCount.textContent = failedAttempts[identifier];
    } else {
        failedAttemptsCount.textContent = '0';
    }
}

// Developer mode event listeners
document.getElementById('developerMode').addEventListener('change', function() {
    updateDeveloperControls();
});

document.getElementById('clearFailedAttempts').addEventListener('click', function() {
    const identifier = document.getElementById('loginIdentifier').value.trim();

    if (identifier) {
        delete failedAttempts[identifier];
        delete lockedAccounts[identifier];
        localStorage.setItem('failedAttempts', JSON.stringify(failedAttempts));
        localStorage.setItem('lockedAccounts', JSON.stringify(lockedAccounts));
        updateFailedAttemptsDisplay();
        showMessage('loginMessage', 'Failed attempts cleared for this identifier.', 'success');
    } else {
        showMessage('loginMessage', 'Please enter an email or phone number first.', 'warning');
    }
});

// Update failed attempts display when identifier changes
document.getElementById('loginIdentifier').addEventListener('input', function() {
    if (document.getElementById('developerMode').checked) {
        updateFailedAttemptsDisplay();
    }
});

// Initialize
clearAllMessages();
updateDeveloperControls();