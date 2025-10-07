// Cash Manager JavaScript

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

// Initialize data
function initializeData() {
    const currentUser = JSON.parse(localStorage.getItem('current_user') || '{}');
    const userKey = `cash_data_${currentUser.username}`;

    if (!localStorage.getItem(userKey)) {
        const initialData = {
            totalDeposit: 0,
            totalWithdraw: 0,
            balance: 0,
            transactions: []
        };
        localStorage.setItem(userKey, JSON.stringify(initialData));
    }
}

// Load data
function loadData() {
    const currentUser = JSON.parse(localStorage.getItem('current_user') || '{}');
    const userKey = `cash_data_${currentUser.username}`;
    const data = JSON.parse(localStorage.getItem(userKey) || '{}');

    document.getElementById('total-deposit').textContent = data.totalDeposit || 0;
    document.getElementById('total-withdraw').textContent = data.totalWithdraw || 0;
    document.getElementById('total-balance').textContent = data.balance || 0;

    loadTransactionHistory(data.transactions || []);
}

// Save data
function saveData(data) {
    const currentUser = JSON.parse(localStorage.getItem('current_user') || '{}');
    const userKey = `cash_data_${currentUser.username}`;
    localStorage.setItem(userKey, JSON.stringify(data));
}

// Load transaction history
function loadTransactionHistory(transactions) {
    const tbody = document.getElementById('transaction-history');
    tbody.innerHTML = '';

    if (transactions.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="text-center text-muted">No transactions yet</td></tr>';
        return;
    }

    transactions.slice(-10).reverse().forEach(transaction => {
        const row = `
            <tr>
                <td>${new Date(transaction.date).toLocaleString()}</td>
                <td>
                    <span class="badge ${transaction.type === 'deposit' ? 'bg-success' : 'bg-danger'}">
                        ${transaction.type === 'deposit' ? 'Deposit' : 'Withdraw'}
                    </span>
                </td>
                <td>₹${transaction.amount}</td>
                <td>₹${transaction.balance}</td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

// Show toast
function showToast(type, message) {
    const toast = new bootstrap.Toast(document.getElementById(`${type}-toast`));
    document.getElementById(`${type}-message`).textContent = message;
    toast.show();
}

// Deposit and withdraw functions are now handled in DOMContentLoaded

// Print statement function
function printStatement() {
    const currentUser = JSON.parse(localStorage.getItem('current_user') || '{}');
    const userKey = `cash_data_${currentUser.username}`;
    const data = JSON.parse(localStorage.getItem(userKey) || '{}');

    const transactions = data.transactions || [];
    let transactionRows = '';

    if (transactions.length === 0) {
        transactionRows = '<tr><td colspan="4" class="text-center">No transactions</td></tr>';
    } else {
        transactions.forEach(transaction => {
            transactionRows += `
                <tr>
                    <td>${new Date(transaction.date).toLocaleString()}</td>
                    <td>${transaction.type === 'deposit' ? 'Deposit' : 'Withdraw'}</td>
                    <td>₹${transaction.amount}</td>
                    <td>₹${transaction.balance}</td>
                </tr>
            `;
        });
    }

    const printContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Cash Manager Statement - ${currentUser.name}</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                .header { text-align: center; margin-bottom: 20px; }
                .totals { display: flex; justify-content: space-around; margin-bottom: 20px; }
                .total-card { border: 1px solid #ccc; padding: 10px; text-align: center; flex: 1; margin: 0 5px; }
                table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
                th { background-color: #f2f2f2; }
                @media print { body { margin: 0; } }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>FinRecord Cash Manager Statement</h1>
                <p>User: ${currentUser.name} (${currentUser.username})</p>
                <p>Generated on: ${new Date().toLocaleString()}</p>
            </div>
            <div class="totals">
                <div class="total-card">
                    <h3>Total Deposit</h3>
                    <p>₹${data.totalDeposit || 0}</p>
                </div>
                <div class="total-card">
                    <h3>Total Withdrawal</h3>
                    <p>₹${data.totalWithdraw || 0}</p>
                </div>
                <div class="total-card">
                    <h3>Balance</h3>
                    <p>₹${data.balance || 0}</p>
                </div>
            </div>
            <h2>Transaction History</h2>
            <table>
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Type</th>
                        <th>Amount</th>
                        <th>Balance</th>
                    </tr>
                </thead>
                <tbody>
                    ${transactionRows}
                </tbody>
            </table>
        </body>
        </html>
    `;

    const printWindow = window.open('', '_blank');
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.print();
}

// Profile functions
function loadProfile() {
    const currentUser = JSON.parse(localStorage.getItem('current_user') || '{}');
    document.getElementById('profile-username').value = currentUser.username;
    document.getElementById('profile-name').value = currentUser.name;
    document.getElementById('profile-password').value = '';
}

// Profile and support form handlers are now in DOMContentLoaded

// Load user's tickets
function loadUserTickets() {
    const currentUser = JSON.parse(localStorage.getItem('current_user') || '{}');
    const tickets = JSON.parse(localStorage.getItem('support_tickets') || '[]');
    const userTickets = tickets.filter(ticket => ticket.username === currentUser.username);

    const tbody = document.getElementById('my-tickets-table');
    tbody.innerHTML = '';

    if (userTickets.length === 0) {
        document.getElementById('no-tickets-message').style.display = 'block';
        return;
    } else {
        document.getElementById('no-tickets-message').style.display = 'none';
    }

    userTickets.forEach(ticket => {
        const row = document.createElement('tr');
        const statusBadge = ticket.status === 'open' ? '<span class="badge bg-warning">Open</span>' : '<span class="badge bg-success">Closed</span>';
        const createdDate = new Date(ticket.createdAt).toLocaleDateString();

        row.innerHTML = `
            <td>${ticket.id}</td>
            <td>${ticket.subject}</td>
            <td>${statusBadge}</td>
            <td>${createdDate}</td>
            <td>
                <button class="btn btn-sm btn-info" onclick="viewUserTicket('${ticket.id}')">
                    <i class="fas fa-eye"></i> View
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Load tickets when modal is shown
document.getElementById('supportModal').addEventListener('shown.bs.modal', function () {
    loadUserTickets();
});

// Load tickets when switching to My Tickets tab
document.getElementById('my-tickets-tab').addEventListener('shown.bs.tab', function () {
    loadUserTickets();
});

// View user's ticket details
function viewUserTicket(ticketId) {
    const tickets = JSON.parse(localStorage.getItem('support_tickets') || '[]');
    const ticket = tickets.find(t => t.id === ticketId);

    if (ticket) {
        document.getElementById('user-ticket-id').textContent = ticket.id;
        document.getElementById('user-ticket-subject').textContent = ticket.subject;
        document.getElementById('user-ticket-description').textContent = ticket.description;
        document.getElementById('user-ticket-status').textContent = ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1);
        document.getElementById('user-ticket-created').textContent = new Date(ticket.createdAt).toLocaleString();

        const closedContainer = document.getElementById('user-ticket-closed-container');
        const remarksContainer = document.getElementById('user-ticket-remarks-container');

        if (ticket.status === 'closed') {
            closedContainer.style.display = 'block';
            document.getElementById('user-ticket-closed').textContent = new Date(ticket.closedAt).toLocaleString();
        } else {
            closedContainer.style.display = 'none';
        }

        if (ticket.adminRemarks && ticket.adminRemarks.trim()) {
            remarksContainer.style.display = 'block';
            document.getElementById('user-ticket-remarks').textContent = ticket.adminRemarks;
        } else {
            remarksContainer.style.display = 'none';
        }

        const modal = new bootstrap.Modal(document.getElementById('viewUserTicketModal'));
        modal.show();
    }
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', function() {
    checkCSPAuth();
    initializeData();
    loadData();
    loadProfile();

    // Add event listeners
    document.getElementById('deposit-btn').addEventListener('click', function() {
        const amount = parseFloat(document.getElementById('deposit-field').value);

        if (!amount || amount <= 0) {
            showToast('error', 'Please enter a valid deposit amount.');
            return;
        }

        const currentUser = JSON.parse(localStorage.getItem('current_user') || '{}');
        const userKey = `cash_data_${currentUser.username}`;
        const data = JSON.parse(localStorage.getItem(userKey) || '{}');

        data.totalDeposit = (data.totalDeposit || 0) + amount;
        data.balance = (data.balance || 0) + amount;
        data.transactions = data.transactions || [];
        data.transactions.push({
            type: 'deposit',
            amount: amount,
            balance: data.balance,
            date: new Date().toISOString()
        });

        saveData(data);
        loadData();

        document.getElementById('deposit-field').value = '';
        showToast('success', `₹${amount} deposited successfully!`);
    });

    document.getElementById('withdraw-btn').addEventListener('click', function() {
        const amount = parseFloat(document.getElementById('withdraw-field').value);

        if (!amount || amount <= 0) {
            showToast('error', 'Please enter a valid withdrawal amount.');
            return;
        }

        const currentUser = JSON.parse(localStorage.getItem('current_user') || '{}');
        const userKey = `cash_data_${currentUser.username}`;
        const data = JSON.parse(localStorage.getItem(userKey) || '{}');

        if (amount > (data.balance || 0)) {
            showToast('error', 'Insufficient balance!');
            return;
        }

        data.totalWithdraw = (data.totalWithdraw || 0) + amount;
        data.balance = (data.balance || 0) - amount;
        data.transactions = data.transactions || [];
        data.transactions.push({
            type: 'withdraw',
            amount: amount,
            balance: data.balance,
            date: new Date().toISOString()
        });

        saveData(data);
        loadData();

        document.getElementById('withdraw-field').value = '';
        showToast('success', `₹${amount} withdrawn successfully!`);
    });

    document.getElementById('reset-btn').addEventListener('click', function() {
        if (!confirm('This will clear all totals and transactions. Are you sure?')) {
            return;
        }

        const currentUser = JSON.parse(localStorage.getItem('current_user') || '{}');
        const userKey = `cash_data_${currentUser.username}`;
        const resetData = {
            totalDeposit: 0,
            totalWithdraw: 0,
            balance: 0,
            transactions: []
        };

        saveData(resetData);
        loadData();
        showToast('success', 'All totals have been reset to zero.');
    });

    document.getElementById('profile-form').addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('profile-name').value.trim();
        const password = document.getElementById('profile-password').value;

        if (!name) {
            showToast('error', 'Please enter your full name.');
            return;
        }

        const users = JSON.parse(localStorage.getItem('finrecord_users') || '[]');
        const currentUser = JSON.parse(localStorage.getItem('current_user') || '{}');
        const userIndex = users.findIndex(u => u.username === currentUser.username);

        if (userIndex !== -1) {
            users[userIndex].name = name;
            if (password) {
                users[userIndex].password = password;
            }
            localStorage.setItem('finrecord_users', JSON.stringify(users));

            // Update current_user
            currentUser.name = name;
            if (password) {
                currentUser.password = password;
            }
            localStorage.setItem('current_user', JSON.stringify(currentUser));

            // Update user info
            document.getElementById('user-info').textContent = `Welcome, ${currentUser.name}`;

            // Close modal
            const modal = bootstrap.Modal.getInstance(document.getElementById('profileModal'));
            modal.hide();

            showToast('success', 'Profile updated successfully!');
            loadProfile(); // Reload form
        }
    });

    document.getElementById('support-form').addEventListener('submit', function(e) {
        e.preventDefault();

        const subject = document.getElementById('ticket-subject').value.trim();
        const description = document.getElementById('ticket-description').value.trim();

        if (!subject || !description) {
            showToast('error', 'Please fill in all fields.');
            return;
        }

        const currentUser = JSON.parse(localStorage.getItem('current_user') || '{}');
        const tickets = JSON.parse(localStorage.getItem('support_tickets') || '[]');

        const newTicket = {
            id: Date.now().toString(),
            username: currentUser.username,
            name: currentUser.name,
            subject: subject,
            description: description,
            status: 'open',
            createdAt: new Date().toISOString(),
            closedAt: null
        };

        tickets.push(newTicket);
        localStorage.setItem('support_tickets', JSON.stringify(tickets));

        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('supportModal'));
        modal.hide();

        // Reset form
        this.reset();

        showToast('success', `Support ticket submitted successfully! Ticket ID: ${newTicket.id}`);
    });

    // Load tickets when switching to My Tickets tab
    document.getElementById('my-tickets-tab').addEventListener('shown.bs.tab', function () {
        loadUserTickets();
    });
});

// Logout function
function logout() {
    localStorage.removeItem('current_user');
    window.location.href = 'index.html';
}