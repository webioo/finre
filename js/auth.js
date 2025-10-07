// Custom Authentication System for FinRecord

// Superadmin credentials (hardcoded for demo - in production, use secure storage)
const SUPERADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'admin123'
};

// Initialize users in localStorage if not exists
function initializeUsers() {
    let users = JSON.parse(localStorage.getItem('finrecord_users') || '[]');

    // Add default superadmin if not exists
    const defaultSuperadmin = { username: 'admin', password: 'admin123', role: 'superadmin', name: 'Default Superadmin' };
    if (!users.some(u => u.username === 'admin' && u.role === 'superadmin')) {
        users.push(defaultSuperadmin);
    }

    // Add default CSP users if not exists
    const defaultCSP1 = { username: 'csp1', password: 'password123', role: 'csp', name: 'CSP Operator 1' };
    const defaultCSP2 = { username: 'csp2', password: 'password123', role: 'csp', name: 'CSP Operator 2' };
    if (!users.some(u => u.username === 'csp1' && u.role === 'csp')) {
        users.push(defaultCSP1);
    }
    if (!users.some(u => u.username === 'csp2' && u.role === 'csp')) {
        users.push(defaultCSP2);
    }

    localStorage.setItem('finrecord_users', JSON.stringify(users));
}

// Show error message
function showError(message) {
    const errorDiv = document.getElementById('error-message');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    setTimeout(() => {
        errorDiv.style.display = 'none';
    }, 5000);
}

// Hide error message
function hideError() {
    document.getElementById('error-message').style.display = 'none';
}

// Rate limiting for auth attempts
function checkRateLimit() {
    const attempts = JSON.parse(localStorage.getItem('auth_attempts') || '[]');
    const now = Date.now();
    const windowMs = 15 * 60 * 1000; // 15 minutes
    const maxAttempts = 5;

    // Filter out old attempts
    const recentAttempts = attempts.filter(time => now - time < windowMs);

    if (recentAttempts.length >= maxAttempts) {
        return false;
    }

    recentAttempts.push(now);
    localStorage.setItem('auth_attempts', JSON.stringify(recentAttempts));
    return true;
}

// Sanitize input (basic validation)
function sanitizeInput(input) {
    return input.replace(/[<>]/g, '');
}

// CSP Login handler
function handleCSPLogin(e) {
    e.preventDefault();
    hideError();

    if (!checkRateLimit()) {
        showError('Too many login attempts. Please try again later.');
        return;
    }

    const username = sanitizeInput(document.getElementById('csp-username').value.trim());
    const password = document.getElementById('csp-password').value;

    if (!username || !password) {
        showError('Please fill in all fields.');
        return;
    }

    const users = JSON.parse(localStorage.getItem('finrecord_users') || '[]');
    const user = users.find(u => u.username === username && u.password === password && u.role === 'csp');

    if (user) {
        // Clear attempts on success
        localStorage.removeItem('auth_attempts');
        // Store session
        localStorage.setItem('current_user', JSON.stringify(user));
        // Check maintenance mode
        if (localStorage.getItem('maintenanceMode') === 'true') {
            window.location.href = 'underconstruction2.html';
        } else {
            // Redirect to dashboard
            window.location.href = 'dashboard.html';
        }
    } else {
        showError('Invalid username or password.');
    }
}

// Superadmin Login handler
function handleAdminLogin(e) {
    e.preventDefault();
    hideError();

    if (!checkRateLimit()) {
        showError('Too many login attempts. Please try again later.');
        return;
    }

    const username = sanitizeInput(document.getElementById('admin-username').value.trim());
    const password = document.getElementById('admin-password').value;

    if (!username || !password) {
        showError('Please fill in all fields.');
        return;
    }

    const users = JSON.parse(localStorage.getItem('finrecord_users') || '[]');
    const user = users.find(u => u.username === username && u.password === password && u.role === 'superadmin');

    if (user) {
        // Clear attempts on success
        localStorage.removeItem('auth_attempts');
        // Store session
        localStorage.setItem('current_user', JSON.stringify(user));
        // Redirect to admin panel
        window.location.href = 'Admin.html';
    } else {
        showError('Invalid admin credentials.');
    }
}

// Check if user is already logged in
function checkAuth() {
    const currentUser = localStorage.getItem('current_user');
    if (currentUser) {
        const user = JSON.parse(currentUser);
        if (user.role === 'csp') {
            if (localStorage.getItem('maintenanceMode') === 'true') {
                window.location.href = 'underconstruction2.html';
            } else {
                window.location.href = 'dashboard.html';
            }
        } else if (user.role === 'superadmin') {
            window.location.href = 'Admin.html';
        }
    }
}

// Logout function (to be used in other pages)
function logout() {
    localStorage.removeItem('current_user');
    window.location.href = 'index.html';
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeUsers();
    checkAuth();

    // Attach event listeners
    const cspForm = document.getElementById('csp-login-form');
    const adminForm = document.getElementById('admin-login-form');

    if (cspForm) {
        cspForm.addEventListener('submit', handleCSPLogin);
    }
    if (adminForm) {
        adminForm.addEventListener('submit', handleAdminLogin);
    }
});