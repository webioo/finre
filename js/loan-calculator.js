// Loan Calculator JavaScript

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

// Calculate EMI
function calculateEMI(principal, rate, time) {
    const monthlyRate = rate / (12 * 100);
    const months = time * 12;

    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
                (Math.pow(1 + monthlyRate, months) - 1);

    return emi;
}

// Form submission handler
function handleLoanFormSubmission(e) {
    e.preventDefault();

    const amount = parseFloat(document.getElementById('amount').value);
    const interest = parseFloat(document.getElementById('interest').value);
    const years = parseFloat(document.getElementById('years').value);

    if (!amount || !interest || !years) {
        alert('Please fill in all fields.');
        return;
    }

    if (amount < 1000) {
        alert('Loan amount must be at least ₹1000.');
        return;
    }

    if (interest < 1 || interest > 50) {
        alert('Interest rate must be between 1% and 50%.');
        return;
    }

    if (years < 1 || years > 30) {
        alert('Loan tenure must be between 1 and 30 years.');
        return;
    }

    const monthlyEMI = calculateEMI(amount, interest, years);
    const totalAmount = monthlyEMI * years * 12;
    const totalInterest = totalAmount - amount;

    // Display results
    document.getElementById('monthly-payment').textContent = `₹${monthlyEMI.toFixed(2)}`;
    document.getElementById('total-payment').textContent = `₹${totalAmount.toFixed(2)}`;
    document.getElementById('total-interest').textContent = `₹${totalInterest.toFixed(2)}`;

    document.getElementById('results').style.display = 'block';
    document.getElementById('results').classList.add('fadeInUp');

    // Scroll to results
    document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
}

// Reset calculator
function resetCalculator() {
    document.getElementById('loan-form').reset();
    document.getElementById('results').style.display = 'none';
}

// Logout function
function logout() {
    localStorage.removeItem('current_user');
    window.location.href = 'index.html';
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    checkCSPAuth();

    // Attach event listeners
    document.getElementById('loan-form').addEventListener('submit', handleLoanFormSubmission);
});