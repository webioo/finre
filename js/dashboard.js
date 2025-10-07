// Dashboard JavaScript

// Check authentication
function checkCSPAuth() {
    // Check maintenance mode
    if (localStorage.getItem('maintenanceMode') === 'true') {
        const currentUser = JSON.parse(localStorage.getItem('current_user') || '{}');
        if (!currentUser.role || currentUser.role !== 'superadmin') {
            window.location.href = 'underconstruction2.html';
            return;
        }
    }

    const currentUser = JSON.parse(localStorage.getItem('current_user') || '{}');
    if (!currentUser.role || (currentUser.role !== 'csp' && currentUser.role !== 'superadmin')) {
        window.location.href = 'index.html';
        return;
    }

    // Update user info
    document.getElementById('user-info').textContent = `Welcome, ${currentUser.name}`;
}

// Load quick stats
function loadQuickStats() {
    const currentUser = JSON.parse(localStorage.getItem('current_user') || '{}');
    const userKey = `cash_data_${currentUser.username}`;
    const cashData = JSON.parse(localStorage.getItem(userKey) || '{}');

    const enrollmentKey = `enrollment_data_${currentUser.username}`;
    const enrollmentData = JSON.parse(localStorage.getItem(enrollmentKey) || '[]');

    // Update stats
    document.getElementById('total-customers').textContent = enrollmentData.length;
    document.getElementById('total-balance').textContent = `₹${cashData.balance || 0}`;
    document.getElementById('total-deposits').textContent = `₹${cashData.totalDeposit || 0}`;
    document.getElementById('total-withdrawals').textContent = `₹${cashData.totalWithdraw || 0}`;
}

// Logout function
function logout() {
    localStorage.removeItem('current_user');
    window.location.href = 'index.html';
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    checkCSPAuth();
    loadQuickStats();
});