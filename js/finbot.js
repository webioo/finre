// FinBot JavaScript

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

// Logout function
function logout() {
    localStorage.removeItem('current_user');
    window.location.href = 'index.html';
}

// Chatbot responses
const responses = {
    greetings: [
        "Hello! How can I assist you with your financial queries today?",
        "Hi there! I'm here to help with your banking and financial questions.",
        "Welcome! What financial topic would you like to know about?"
    ],
    loan: [
        "For loan information, you can use our Loan Calculator to estimate EMIs. What type of loan are you interested in?",
        "Loans typically require collateral and good credit score. Would you like me to explain the loan application process?",
        "Our loan products include personal loans, home loans, and business loans. Each has different interest rates and terms."
    ],
    deposit: [
        "You can make deposits through our Cash Manager feature. It tracks all your transactions securely.",
        "Deposits can be made in cash or through transfer. Minimum deposit amounts vary by account type.",
        "For deposit queries, please check your account balance using the Cash Manager tool."
    ],
    withdrawal: [
        "Withdrawals can be processed through the Cash Manager. Please ensure sufficient balance.",
        "ATM withdrawals are available 24/7. Branch withdrawals may require account verification.",
        "For large withdrawals, advance notice may be required for processing."
    ],
    interest: [
        "Interest rates vary by product. Savings accounts typically offer 3-5% interest annually.",
        "Loan interest rates depend on credit score and loan amount. Current rates start from 8.5%.",
        "Fixed deposit interest rates range from 5-7% depending on the tenure."
    ],
    account: [
        "We offer savings, current, and fixed deposit accounts. Each has different features and minimum balances.",
        "To open an account, you'll need valid ID proof and address verification.",
        "Account statements are available online. You can also request physical statements."
    ],
    default: [
        "I'm sorry, I didn't understand that. Could you please rephrase your question?",
        "For specific banking services, I recommend visiting our branch or using our online tools.",
        "I'm here to help with general financial questions. For account-specific queries, please contact customer service."
    ]
};

// Function to get bot response
function getBotResponse(message) {
    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
        return responses.greetings[Math.floor(Math.random() * responses.greetings.length)];
    } else if (lowerMessage.includes('loan') || lowerMessage.includes('emi') || lowerMessage.includes('borrow')) {
        return responses.loan[Math.floor(Math.random() * responses.loan.length)];
    } else if (lowerMessage.includes('deposit') || lowerMessage.includes('save') || lowerMessage.includes('saving')) {
        return responses.deposit[Math.floor(Math.random() * responses.deposit.length)];
    } else if (lowerMessage.includes('withdraw') || lowerMessage.includes('withdrawal') || lowerMessage.includes('cash')) {
        return responses.withdrawal[Math.floor(Math.random() * responses.withdrawal.length)];
    } else if (lowerMessage.includes('interest') || lowerMessage.includes('rate') || lowerMessage.includes('percentage')) {
        return responses.interest[Math.floor(Math.random() * responses.interest.length)];
    } else if (lowerMessage.includes('account') || lowerMessage.includes('open') || lowerMessage.includes('statement')) {
        return responses.account[Math.floor(Math.random() * responses.account.length)];
    } else {
        return responses.default[Math.floor(Math.random() * responses.default.length)];
    }
}

// Add message to chat
function addMessage(content, isUser = false) {
    const chatMessages = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';

    if (!isUser) {
        const icon = document.createElement('i');
        icon.className = 'fas fa-robot';
        contentDiv.appendChild(icon);
    }

    const textSpan = document.createElement('span');
    textSpan.textContent = content;
    contentDiv.appendChild(textSpan);

    messageDiv.appendChild(contentDiv);
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Send message
function sendMessage() {
    const input = document.getElementById('user-input');
    const message = input.value.trim();

    if (!message) return;

    // Add user message
    addMessage(message, true);
    input.value = '';

    // Show typing indicator
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot-message typing-indicator';
    typingDiv.innerHTML = '<div class="message-content"><i class="fas fa-robot"></i><span>FinBot is typing...</span></div>';
    document.getElementById('chat-messages').appendChild(typingDiv);

    // Simulate bot response delay
    setTimeout(() => {
        // Remove typing indicator
        document.getElementById('chat-messages').removeChild(typingDiv);

        // Add bot response
        const response = getBotResponse(message);
        addMessage(response);
    }, 1000 + Math.random() * 1000); // Random delay between 1-2 seconds
}

// Handle Enter key
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    checkCSPAuth();
});