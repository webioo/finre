// Enrollment JavaScript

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
    const userKey = `enrollment_data_${currentUser.username}`;

    if (!localStorage.getItem(userKey)) {
        localStorage.setItem(userKey, JSON.stringify([]));
    }
}

// Load customers
function loadCustomers() {
    const currentUser = JSON.parse(localStorage.getItem('current_user') || '{}');
    const userKey = `enrollment_data_${currentUser.username}`;
    const customers = JSON.parse(localStorage.getItem(userKey) || '[]');

    const tbody = document.getElementById('customers-table');
    tbody.innerHTML = '';

    if (customers.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center text-muted">No customers enrolled yet</td></tr>';
        return;
    }

    customers.forEach((customer, index) => {
        const cards = customer.cards.length > 0 ? customer.cards.join(', ') : 'None';
        const photoHtml = customer.photo ?
            `<img src="${customer.photo}" alt="Photo" style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px;">` :
            '<span class="text-muted">No photo</span>';

        const row = `
            <tr>
                <td>${customer.name}</td>
                <td>${customer.email}</td>
                <td>${customer.mobile}</td>
                <td>${customer.gender}</td>
                <td>${cards}</td>
                <td>${photoHtml}</td>
                <td>${new Date(customer.date).toLocaleDateString()}</td>
                <td>
                    <button class="btn btn-sm btn-danger" onclick="deleteCustomer(${index})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

// Save customer data
function saveCustomer(customer) {
    const currentUser = JSON.parse(localStorage.getItem('current_user') || '{}');
    const userKey = `enrollment_data_${currentUser.username}`;
    const customers = JSON.parse(localStorage.getItem(userKey) || '[]');

    customers.push(customer);
    localStorage.setItem(userKey, JSON.stringify(customers));
}

// Sanitize input
function sanitizeInput(input) {
    return input.replace(/[<>]/g, '');
}

// Read uploaded file as base64
function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

// Show loading
function showLoading(buttonId) {
    const btn = document.getElementById(buttonId);
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Processing...';
}

// Hide loading
function hideLoading(buttonId, text) {
    const btn = document.getElementById(buttonId);
    btn.disabled = false;
    btn.innerHTML = text;
}

// Form submission
document.getElementById('enrollment-form').addEventListener('submit', async function(e) {
    e.preventDefault();

    showLoading('submit-btn');

    const name = sanitizeInput(document.getElementById('name').value.trim());
    const email = sanitizeInput(document.getElementById('email').value.trim());
    const mobile = sanitizeInput(document.getElementById('mobile').value.trim());
    const imageLink = sanitizeInput(document.getElementById('imageLink').value.trim());
    const photoFile = document.getElementById('photoFile').files[0];
    const gender = document.querySelector('input[name="gender"]:checked')?.value;

    // Get selected cards
    const cardCheckboxes = document.querySelectorAll('input[name="cards"]:checked');
    const cards = Array.from(cardCheckboxes).map(cb => cb.value);

    if (!name || !email || !mobile || !gender) {
        hideLoading('submit-btn', '<i class="fas fa-save"></i> Submit');
        alert('Please fill in all required fields.');
        return;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        hideLoading('submit-btn', '<i class="fas fa-save"></i> Submit');
        alert('Please enter a valid email address.');
        return;
    }

    // Validate mobile
    const mobileRegex = /^[0-9]{10}$/;
    if (!mobileRegex.test(mobile)) {
        hideLoading('submit-btn', '<i class="fas fa-save"></i> Submit');
        alert('Please enter a valid 10-digit mobile number.');
        return;
    }

    let photo = imageLink; // Default to URL

    // If file is uploaded, read it
    if (photoFile) {
        try {
            photo = await readFileAsDataURL(photoFile);
        } catch (error) {
            hideLoading('submit-btn', '<i class="fas fa-save"></i> Submit');
            alert('Error reading photo file. Please try again.');
            return;
        }
    }

    const customer = {
        name: name,
        email: email,
        mobile: mobile,
        photo: photo,
        gender: gender,
        cards: cards,
        date: new Date().toISOString()
    };

    saveCustomer(customer);
    loadCustomers();
    clearForm();

    hideLoading('submit-btn', '<i class="fas fa-save"></i> Submit');
    alert('Customer enrolled successfully!');
});

// Clear form
function clearForm() {
    document.getElementById('enrollment-form').reset();
    // Clear file input separately
    document.getElementById('photoFile').value = '';
}

// Delete customer
function deleteCustomer(index) {
    if (!confirm('Are you sure you want to delete this customer?')) {
        return;
    }

    const currentUser = JSON.parse(localStorage.getItem('current_user') || '{}');
    const userKey = `enrollment_data_${currentUser.username}`;
    const customers = JSON.parse(localStorage.getItem(userKey) || '[]');

    customers.splice(index, 1);
    localStorage.setItem(userKey, JSON.stringify(customers));
    loadCustomers();

    alert('Customer deleted successfully!');
}

// Print list
function printList() {
    const currentUser = JSON.parse(localStorage.getItem('current_user') || '{}');
    const userKey = `enrollment_data_${currentUser.username}`;
    const customers = JSON.parse(localStorage.getItem(userKey) || '[]');

    let printContent = `
        <table class="table table-bordered">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Mobile</th>
                    <th>Gender</th>
                    <th>Cards</th>
                    <th>Date</th>
                </tr>
            </thead>
            <tbody>
    `;

    customers.forEach(customer => {
        const cards = customer.cards.length > 0 ? customer.cards.join(', ') : 'None';
        printContent += `
            <tr>
                <td>${customer.name}</td>
                <td>${customer.email}</td>
                <td>${customer.mobile}</td>
                <td>${customer.gender}</td>
                <td>${cards}</td>
                <td>${new Date(customer.date).toLocaleDateString()}</td>
            </tr>
        `;
    });

    printContent += '</tbody></table>';

    document.getElementById('print-content').innerHTML = printContent;
    document.getElementById('print-section').style.display = 'block';

    window.print();

    document.getElementById('print-section').style.display = 'none';
}

// Logout function
function logout() {
    localStorage.removeItem('current_user');
    window.location.href = 'index.html';
}

// Initialize
checkCSPAuth();
initializeData();
loadCustomers();