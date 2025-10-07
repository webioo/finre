// Admin Panel JavaScript

// Check authentication
function checkAdminAuth() {
    const currentUser = JSON.parse(localStorage.getItem('current_user') || '{}');
    if (!currentUser.role || currentUser.role !== 'superadmin') {
        window.location.href = 'index.html';
    }
    // Update user info
    document.getElementById('user-info').textContent = `Welcome, ${currentUser.name}`;
}

// Load CSP users table
function loadCSPUsers() {
    const users = JSON.parse(localStorage.getItem('finrecord_users') || '[]');
    const tbody = document.getElementById('csp-table');
    tbody.innerHTML = '';

    users.forEach((user, globalIndex) => {
        if (user.role === 'csp') {
            const row = `
                <tr>
                    <td>${user.username}</td>
                    <td>${user.name}</td>
                    <td><span class="badge bg-primary">${user.role.toUpperCase()}</span></td>
                    <td>
                        <button class="btn btn-sm btn-warning me-2" onclick="editCSPUser(${globalIndex})">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="deleteCSPUser(${globalIndex})">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </td>
                </tr>
            `;
            tbody.innerHTML += row;
        }
    });
}

// Load superadmin users table
function loadSuperadminUsers() {
    const users = JSON.parse(localStorage.getItem('finrecord_users') || '[]');
    const tbody = document.getElementById('superadmin-table');
    tbody.innerHTML = '';

    users.forEach((user, globalIndex) => {
        if (user.role === 'superadmin') {
            const isDefault = user.username === 'admin';
            const deleteBtn = isDefault ? '<span class="text-muted">Undeletable</span>' : `<button class="btn btn-sm btn-danger" onclick="deleteSuperadminUser(${globalIndex})"><i class="fas fa-trash"></i> Delete</button>`;
            const row = `
                <tr>
                    <td>${user.username}</td>
                    <td>${user.name}</td>
                    <td><span class="badge bg-success">${user.role.toUpperCase()}</span></td>
                    <td>
                        <button class="btn btn-sm btn-warning me-2" onclick="editSuperadminUser(${globalIndex})">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        ${deleteBtn}
                    </td>
                </tr>
            `;
            tbody.innerHTML += row;
        }
    });
}

// Add new CSP user function
function addCSPUser(e) {
    e.preventDefault();

    const username = document.getElementById('new-csp-username').value.trim();
    const password = document.getElementById('new-csp-password').value;
    const name = document.getElementById('new-csp-name').value.trim();

    if (!username || !password || !name) {
        alert('Please fill in all fields.');
        return;
    }

    const users = JSON.parse(localStorage.getItem('finrecord_users') || '[]');

    // Check if username exists
    if (users.some(u => u.username === username)) {
        alert('Username already exists.');
        return;
    }

    users.push({
        username: username,
        password: password,
        name: name,
        role: 'csp'
    });

    localStorage.setItem('finrecord_users', JSON.stringify(users));
    loadCSPUsers();
    logAction('Added CSP User', username);

    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('addCSPModal'));
    modal.hide();

    // Reset form
    e.target.reset();

    alert('CSP User added successfully!');
}

// Add new superadmin user function
function addSuperadminUser(e) {
    e.preventDefault();

    const username = document.getElementById('new-superadmin-username').value.trim();
    const password = document.getElementById('new-superadmin-password').value;
    const name = document.getElementById('new-superadmin-name').value.trim();

    if (!username || !password || !name) {
        alert('Please fill in all fields.');
        return;
    }

    const users = JSON.parse(localStorage.getItem('finrecord_users') || '[]');

    // Check if username exists
    if (users.some(u => u.username === username)) {
        alert('Username already exists.');
        return;
    }

    users.push({
        username: username,
        password: password,
        name: name,
        role: 'superadmin'
    });

    localStorage.setItem('finrecord_users', JSON.stringify(users));
    loadSuperadminUsers();
    logAction('Added Super Admin', username);

    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('addSuperadminModal'));
    modal.hide();

    // Reset form
    e.target.reset();

    alert('Super Admin added successfully!');
}

// Edit CSP user
function editCSPUser(index) {
    const users = JSON.parse(localStorage.getItem('finrecord_users') || '[]');
    const user = users[index];

    document.getElementById('edit-csp-index').value = index;
    document.getElementById('edit-csp-username').value = user.username;
    document.getElementById('edit-csp-password').value = '';
    document.getElementById('edit-csp-name').value = user.name;

    const modal = new bootstrap.Modal(document.getElementById('editCSPModal'));
    modal.show();
}

// Update CSP user
function updateCSPUser(e) {
    e.preventDefault();

    const index = document.getElementById('edit-csp-index').value;
    const username = document.getElementById('edit-csp-username').value.trim();
    const password = document.getElementById('edit-csp-password').value;
    const name = document.getElementById('edit-csp-name').value.trim();

    if (!username || !name) {
        alert('Please fill in username and name.');
        return;
    }

    const users = JSON.parse(localStorage.getItem('finrecord_users') || '[]');

    // Check if username exists (excluding current user)
    if (users.some((u, i) => u.username === username && i != index)) {
        alert('Username already exists.');
        return;
    }

    users[index].username = username;
    users[index].name = name;
    if (password) {
        users[index].password = password;
    }

    localStorage.setItem('finrecord_users', JSON.stringify(users));
    loadCSPUsers();
    logAction('Updated CSP User', username);

    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('editCSPModal'));
    modal.hide();

    alert('CSP User updated successfully!');
}

// Delete CSP user
function deleteCSPUser(index) {
    if (!confirm('Are you sure you want to delete this CSP user?')) {
        return;
    }

    const users = JSON.parse(localStorage.getItem('finrecord_users') || '[]');
    const deletedUser = users[index].username;
    users.splice(index, 1);
    localStorage.setItem('finrecord_users', JSON.stringify(users));
    loadCSPUsers();
    logAction('Deleted CSP User', deletedUser);

    alert('CSP User deleted successfully!');
}

// Edit superadmin user
function editSuperadminUser(index) {
    const users = JSON.parse(localStorage.getItem('finrecord_users') || '[]');
    const user = users[index];

    document.getElementById('edit-superadmin-index').value = index;
    document.getElementById('edit-superadmin-username').value = user.username;
    document.getElementById('edit-superadmin-password').value = '';
    document.getElementById('edit-superadmin-name').value = user.name;

    const modal = new bootstrap.Modal(document.getElementById('editSuperadminModal'));
    modal.show();
}

// Update superadmin user
function updateSuperadminUser(e) {
    e.preventDefault();

    const index = document.getElementById('edit-superadmin-index').value;
    const username = document.getElementById('edit-superadmin-username').value.trim();
    const password = document.getElementById('edit-superadmin-password').value;
    const name = document.getElementById('edit-superadmin-name').value.trim();

    if (!username || !name) {
        alert('Please fill in username and name.');
        return;
    }

    const users = JSON.parse(localStorage.getItem('finrecord_users') || '[]');

    // Check if username exists (excluding current user)
    if (users.some((u, i) => u.username === username && i != index)) {
        alert('Username already exists.');
        return;
    }

    users[index].username = username;
    users[index].name = name;
    if (password) {
        users[index].password = password;
    }

    localStorage.setItem('finrecord_users', JSON.stringify(users));
    loadSuperadminUsers();
    logAction('Updated Super Admin', username);

    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('editSuperadminModal'));
    modal.hide();

    alert('Super Admin updated successfully!');
}

// Delete superadmin user
function deleteSuperadminUser(index) {
    const users = JSON.parse(localStorage.getItem('finrecord_users') || '[]');
    const user = users[index];

    if (user.username === 'admin') {
        alert('The default admin cannot be deleted.');
        return;
    }

    if (!confirm('Are you sure you want to delete this Super Admin?')) {
        return;
    }

    const deletedUser = users[index].username;
    users.splice(index, 1);
    localStorage.setItem('finrecord_users', JSON.stringify(users));
    loadSuperadminUsers();
    logAction('Deleted Super Admin', deletedUser);

    alert('Super Admin deleted successfully!');
}

// Audit log functions
function logAction(action, details) {
    const logs = JSON.parse(localStorage.getItem('audit_logs') || '[]');
    logs.push({
        timestamp: new Date().toLocaleString(),
        action: action,
        details: details,
        user: JSON.parse(localStorage.getItem('current_user') || '{}').username || 'Unknown'
    });
    localStorage.setItem('audit_logs', JSON.stringify(logs));
    loadAuditLogs();
}

function loadAuditLogs() {
    const logs = JSON.parse(localStorage.getItem('audit_logs') || '[]');
    const tbody = document.getElementById('audit-table');
    tbody.innerHTML = '';
    logs.slice(-50).reverse().forEach(log => {  // Show last 50 logs
        const row = `
            <tr>
                <td>${log.timestamp}</td>
                <td>${log.action}</td>
                <td>${log.user}</td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

// Dashboard functions
function loadDashboard() {
    const users = JSON.parse(localStorage.getItem('finrecord_users') || '[]');
    const cspCount = users.filter(u => u.role === 'csp').length;
    const superadminCount = users.filter(u => u.role === 'superadmin').length;
    const logs = JSON.parse(localStorage.getItem('audit_logs') || '[]');
    const tickets = JSON.parse(localStorage.getItem('support_tickets') || '[]');

    document.getElementById('total-users').textContent = users.length;
    document.getElementById('csp-count').textContent = cspCount;
    document.getElementById('superadmin-count').textContent = superadminCount;
    document.getElementById('recent-actions').textContent = logs.length;

    // Update badges
    document.getElementById('csp-badge').textContent = cspCount;
    document.getElementById('superadmin-badge').textContent = superadminCount;
}

// Reports
function generateReport() {
    const users = JSON.parse(localStorage.getItem('finrecord_users') || '[]');
    const report = `
        <h5>User Report</h5>
        <p>Total Users: ${users.length}</p>
        <p>CSP Users: ${users.filter(u => u.role === 'csp').length}</p>
        <p>Super Admins: ${users.filter(u => u.role === 'superadmin').length}</p>
        <p>Generated on: ${new Date().toLocaleString()}</p>
    `;
    document.getElementById('report-content').innerHTML = report;
}

// Tab switching function
function showTab(tabId) {
    // Hide all tab panes
    const tabPanes = document.querySelectorAll('.tab-pane');
    tabPanes.forEach(pane => pane.classList.remove('show', 'active'));

    // Show selected tab
    const targetTab = document.getElementById(tabId);
    if (targetTab) {
        targetTab.classList.add('show', 'active');
    }

    // Update nav links if needed (for user management sub-tabs, etc.)
    // This is optional, as some tabs don't have nav links
}

// Profile functions
function loadProfile() {
    const currentUser = JSON.parse(localStorage.getItem('current_user') || '{}');
    document.getElementById('profile-username').value = currentUser.username;
    document.getElementById('profile-name').value = currentUser.name;
    document.getElementById('profile-password').value = '';
}

function updateProfile(e) {
    e.preventDefault();

    const name = document.getElementById('profile-name').value.trim();
    const password = document.getElementById('profile-password').value;

    if (!name) {
        alert('Please enter your full name.');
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

        logAction('Updated Profile', currentUser.username);
        alert('Profile updated successfully!');
        loadProfile(); // Reload form
    }
}

// Show tab function for navbar
function showTab(tabId) {
    const tabEl = document.querySelector(`button[data-bs-target="#${tabId}"]`);
    if (tabEl) {
        tabEl.click();
    }
}

// Logout function
function logout() {
    localStorage.removeItem('current_user');
    window.location.href = 'index.html';
}

// Support tickets functions
function loadTickets(filter = 'all') {
    const tickets = JSON.parse(localStorage.getItem('support_tickets') || '[]');
    const tbody = document.getElementById('tickets-table');
    tbody.innerHTML = '';

    let filteredTickets = tickets;
    if (filter !== 'all') {
        filteredTickets = tickets.filter(t => t.status === filter);
    }

    if (filteredTickets.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">No tickets found</td></tr>';
        return;
    }

    filteredTickets.reverse().forEach(ticket => {
        const statusBadge = ticket.status === 'open' ? '<span class="badge bg-success">Open</span>' : '<span class="badge bg-secondary">Closed</span>';
        const row = `
            <tr>
                <td>${ticket.id}</td>
                <td>${ticket.name} (${ticket.username})</td>
                <td>${ticket.subject}</td>
                <td>${statusBadge}</td>
                <td>${new Date(ticket.createdAt).toLocaleString()}</td>
                <td>
                    <button class="btn btn-sm btn-info me-2" onclick="viewTicket('${ticket.id}')">
                        <i class="fas fa-eye"></i> View
                    </button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

function filterTickets(status) {
    loadTickets(status);
}

function viewTicket(ticketId) {
    const tickets = JSON.parse(localStorage.getItem('support_tickets') || '[]');
    const ticket = tickets.find(t => t.id === ticketId);

    if (ticket) {
        document.getElementById('ticket-id').textContent = ticket.id;
        document.getElementById('ticket-user').textContent = `${ticket.name} (${ticket.username})`;
        document.getElementById('ticket-subject-display').textContent = ticket.subject;
        document.getElementById('ticket-description-display').textContent = ticket.description;
        document.getElementById('ticket-status').textContent = ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1);
        document.getElementById('ticket-created').textContent = new Date(ticket.createdAt).toLocaleString();
        document.getElementById('ticket-remarks').value = ticket.adminRemarks || '';

        const closeContainer = document.getElementById('ticket-closed-container');
        const closeBtn = document.getElementById('close-ticket-btn');

        if (ticket.status === 'closed') {
            closeContainer.style.display = 'block';
            document.getElementById('ticket-closed').textContent = new Date(ticket.closedAt).toLocaleString();
            closeBtn.style.display = 'none';
        } else {
            closeContainer.style.display = 'none';
            closeBtn.style.display = 'inline-block';
            closeBtn.setAttribute('data-ticket-id', ticketId);
        }

        const modal = new bootstrap.Modal(document.getElementById('viewTicketModal'));
        modal.show();
    }
}

function closeTicket() {
    const ticketId = document.getElementById('close-ticket-btn').getAttribute('data-ticket-id');
    const tickets = JSON.parse(localStorage.getItem('support_tickets') || '[]');
    const ticketIndex = tickets.findIndex(t => t.id === ticketId);

    if (ticketIndex !== -1) {
        tickets[ticketIndex].status = 'closed';
        tickets[ticketIndex].closedAt = new Date().toISOString();
        localStorage.setItem('support_tickets', JSON.stringify(tickets));

        loadTickets();
        logAction('Closed Support Ticket', ticketId);

        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('viewTicketModal'));
        modal.hide();

        alert('Ticket closed successfully!');
    }
}

function saveRemarks() {
    const ticketId = document.getElementById('ticket-id').textContent;
    const remarks = document.getElementById('ticket-remarks').value.trim();
    const tickets = JSON.parse(localStorage.getItem('support_tickets') || '[]');
    const ticketIndex = tickets.findIndex(t => t.id === ticketId);

    if (ticketIndex !== -1) {
        tickets[ticketIndex].adminRemarks = remarks;
        localStorage.setItem('support_tickets', JSON.stringify(tickets));

        logAction('Updated Support Ticket Remarks', ticketId);

        alert('Remarks saved successfully!');
    }
}

// Tab navigation function
function showTab(tabName) {
    // Remove active class from all navbar links
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    navLinks.forEach(link => link.classList.remove('active'));

    // Add active class to clicked navbar link
    const clickedLink = document.querySelector(`.navbar-nav .nav-link[href="#${tabName}"]`);
    if (clickedLink) {
        clickedLink.classList.add('active');
    }

    // Activate the corresponding Bootstrap tab
    const bootstrapTab = document.querySelector(`#adminTabs [data-bs-target="#${tabName}"]`);
    if (bootstrapTab) {
        const tab = new bootstrap.Tab(bootstrapTab);
        tab.show();
    }
}

// Settings functions
function loadSettings() {
    const maintenanceMode = localStorage.getItem('maintenanceMode') === 'true';
    document.getElementById('maintenance-mode').checked = maintenanceMode;
}

function saveSettings(event) {
    event.preventDefault();

    const maintenanceMode = document.getElementById('maintenance-mode').checked;

    localStorage.setItem('maintenanceMode', maintenanceMode.toString());

    logAction('Updated System Settings', `Maintenance Mode: ${maintenanceMode ? 'Enabled' : 'Disabled'}`);

    // Show success message with better UX
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success alert-dismissible fade show mt-3';
    alertDiv.innerHTML = `
        <i class="fas fa-check-circle me-2"></i>Settings saved successfully!
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    const form = document.getElementById('settings-form');
    form.appendChild(alertDiv);

    // Auto remove after 3 seconds
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.remove();
        }
    }, 3000);
}

function filterTable(tableBodyId, searchTerm = '') {
    const tbody = document.getElementById(tableBodyId);
    if (!tbody) {
        console.warn(`Table body with ID "${tableBodyId}" not found for filtering.`);
        return;
    }

    const filterText = searchTerm.trim().toLowerCase();
    const rows = Array.from(tbody.querySelectorAll('tr'));
    let visibleCount = 0;

    rows.forEach(row => {
        const rowText = row.textContent.toLowerCase();
        const matches = rowText.includes(filterText);
        row.style.display = matches ? '' : 'none';
        if (matches) {
            visibleCount++;
        }
    });

    toggleEmptyState(tbody, visibleCount === 0);
}

function resetTableFilters(tableBodyId, triggerBtn) {
    const tbody = document.getElementById(tableBodyId);
    if (!tbody) return;

    updateActiveFilter(triggerBtn);

    const searchInput = document.querySelector(`[data-table-search="${tableBodyId}"]`);
    if (searchInput) {
        searchInput.value = '';
    }

    Array.from(tbody.querySelectorAll('tr')).forEach(row => {
        row.style.display = '';
    });

    toggleEmptyState(tbody, tbody.querySelectorAll('tr').length === 0);
}

function filterRecentlyAdded(tableBodyId, triggerBtn) {
    const tbody = document.getElementById(tableBodyId);
    if (!tbody) return;

    const rows = Array.from(tbody.querySelectorAll('tr'));
    const recentRows = rows.slice(-5); // Show last 5 entries as "recent"

    rows.forEach((row, index) => {
        // Keep rows visible only if they are within the last 5 entries
        row.style.display = index >= rows.length - recentRows.length ? '' : 'none';
    });

    updateActiveFilter(triggerBtn);
    toggleEmptyState(tbody, recentRows.length === 0);
}

function filterRole(tableBodyId, role, triggerBtn) {
    const tbody = document.getElementById(tableBodyId);
    if (!tbody) return;

    const rows = Array.from(tbody.querySelectorAll('tr'));
    let visibleCount = 0;

    rows.forEach(row => {
        const roleCell = row.querySelector('td:nth-child(3)');
        const matches = roleCell && roleCell.textContent.toLowerCase().includes(role.toLowerCase());
        row.style.display = matches ? '' : 'none';
        if (matches) {
            visibleCount++;
        }
    });

    updateActiveFilter(triggerBtn);
    toggleEmptyState(tbody, visibleCount === 0);
}

function toggleEmptyState(tbody, isEmpty) {
    const emptyText = tbody.getAttribute('data-empty-text') || 'No records found.';
    const emptyColspan = tbody.getAttribute('data-empty-colspan') || tbody.closest('table')?.querySelectorAll('thead th').length || 1;

    let emptyRow = tbody.querySelector('.table-empty-state-row');
    if (isEmpty) {
        if (!emptyRow) {
            emptyRow = document.createElement('tr');
            emptyRow.className = 'table-empty-state-row';
            emptyRow.innerHTML = `<td colspan="${emptyColspan}" class="table-empty-state">${emptyText}</td>`;
            tbody.appendChild(emptyRow);
        }
    } else if (emptyRow) {
        emptyRow.remove();
    }
}

function updateActiveFilter(triggerBtn) {
    if (!triggerBtn) return;
    const group = triggerBtn.getAttribute('data-filter-group');
    if (!group) return;

    const buttons = document.querySelectorAll(`[data-filter-group="${group}"]`);
    buttons.forEach(button => button.classList.remove('active'));
    triggerBtn.classList.add('active');
}

function attachTableFiltering() {
    const searchInputs = document.querySelectorAll('[data-table-search]');
    searchInputs.forEach(input => {
        const tableBodyId = input.getAttribute('data-table-search');
        input.addEventListener('input', () => filterTable(tableBodyId, input.value));
    });

    const filterButtons = document.querySelectorAll('[data-filter-group]');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const group = button.getAttribute('data-filter-group');
            const tableBodyId = button.dataset.filterTable || button.dataset.tableTarget || button.dataset.tableId || button.getAttribute('data-table-target');

            if (group === 'tickets') {
                const status = button.dataset.filterStatus || button.dataset.filterValue || button.dataset.filterRole || button.dataset.status;
                filterTickets(status || 'all');
                updateActiveFilter(button);
                return;
            }

            if (button.dataset.filterRole) {
                filterRole(tableBodyId, button.dataset.filterRole, button);
                return;
            }

            if (button.dataset.filterRecentlyAdded === 'true') {
                filterRecentlyAdded(tableBodyId, button);
                return;
            }

            if (button.id.endsWith('-filter-recent')) {
                const inferredTableId = button.id.replace('-filter-recent', '-table');
                filterRecentlyAdded(tableBodyId || inferredTableId, button);
            }
        });
    });
}

const THEME_STORAGE_KEY = 'finrecord_admin_theme';

function updateThemeToggleState(theme) {
    const toggleBtn = document.getElementById('theme-toggle');
    if (!toggleBtn) return;

    const icon = toggleBtn.querySelector('i');
    const label = toggleBtn.querySelector('span');
    const isDark = theme === 'dark';

    toggleBtn.setAttribute('aria-pressed', isDark.toString());

    if (icon) {
        icon.classList.toggle('fa-moon', !isDark);
        icon.classList.toggle('fa-sun', isDark);
    }

    if (label) {
        label.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    }

    toggleBtn.classList.toggle('btn-outline-light', isDark);
    toggleBtn.classList.toggle('btn-control', !isDark);
}

function applyTheme(theme) {
    const body = document.body;
    if (theme === 'dark') {
        body.setAttribute('data-theme', 'dark');
    } else {
        body.removeAttribute('data-theme');
        theme = 'light';
    }
    updateThemeToggleState(theme);
}

function initThemeToggle() {
    const toggleBtn = document.getElementById('theme-toggle');
    if (!toggleBtn) return;

    const storedPreference = localStorage.getItem(THEME_STORAGE_KEY);
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = storedPreference || (prefersDark ? 'dark' : 'light');

    applyTheme(initialTheme);

    toggleBtn.addEventListener('click', () => {
        const currentTheme = document.body.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
        applyTheme(nextTheme);
    });

    if (window.matchMedia) {
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', event => {
            const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);
            if (storedTheme) return;
            applyTheme(event.matches ? 'dark' : 'light');
        });
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    checkAdminAuth();
    loadCSPUsers();
    loadSuperadminUsers();
    loadDashboard();
    loadAuditLogs();
    loadProfile();
    loadTickets();
    loadSettings();

    initThemeToggle();
    attachTableFiltering();

    // Add form submit events
    document.getElementById('settings-form').addEventListener('submit', saveSettings);
    document.getElementById('profile-form').addEventListener('submit', updateProfile);
    document.getElementById('add-csp-form').addEventListener('submit', addCSPUser);
    document.getElementById('add-superadmin-form').addEventListener('submit', addSuperadminUser);
    document.getElementById('edit-csp-form').addEventListener('submit', updateCSPUser);
    document.getElementById('edit-superadmin-form').addEventListener('submit', updateSuperadminUser);
});