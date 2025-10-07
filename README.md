# FinRecord: Banking Solution for CSP Operators

FinRecord is a modern, secure web application designed to assist Customer Service Point (CSP) operators in India with essential banking operations. Built with a focus on usability, security, and functionality, it provides tools for cash management, loan calculations, customer enrollment, and AI-powered assistance.

## Features

### 🔐 Authentication System
- **Superadmin Login**: Manage users, oversee operations, and administer the platform
- **CSP Login**: Access platform features for daily banking operations
- Secure session-based authentication with local storage

### 💰 Cash Manager
- Real-time tracking of deposits and withdrawals
- Automatic balance calculation
- Transaction history with timestamps
- Print statements for records
- Persistent data storage per user

### 🧮 Loan Calculator
- EMI calculation with principal, interest rate, and tenure
- Displays monthly payments, total amount, and interest
- Input validation and error handling
- Modern, responsive interface

### 👥 New Enrollment
- Customer registration form with validation
- Capture personal details, contact info, and preferences
- Support for photo uploads via URL
- Card preference selection (Visa, MasterCard, RuPay)
- Customer list management with print functionality
- Data persistence and easy retrieval

### 🤖 FinBot 4.0
- AI-powered chatbot for loan information
- Integrated external chatbot service
- Provides loan details, requirements, and guidance

## Technology Stack

- **Frontend**: HTML5, CSS3, Bootstrap 5, JavaScript (ES6+)
- **Styling**: Custom CSS with gradients and modern design
- **Authentication**: Custom JavaScript-based auth (no external services)
- **Storage**: Browser localStorage for data persistence
- **Icons**: Font Awesome
- **Fonts**: Google Fonts (Poppins)

## Getting Started

1. **Clone/Download** the project files
2. **Open** `index.html` in a modern web browser
3. **Login** as Superadmin (username: `admin`, password: `admin123`) or CSP user
4. **Navigate** through the features using the top navigation

### Default Credentials

#### Superadmin
- Username: `admin`
- Password: `admin123`

#### CSP Users (created by Superadmin)
- Default users are pre-loaded for demo purposes

## Security Features

- Session-based authentication
- Role-based access control
- Input validation and sanitization
- Secure data storage in browser
- Logout functionality with session cleanup

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Data Storage

All data is stored locally in the browser using localStorage:
- User sessions
- Cash transaction data
- Customer enrollment data
- User management data

**Note**: Data persists across sessions but is browser-specific. Clear browser data will reset all information.

## Development

The application is built with vanilla JavaScript for maximum compatibility and minimal dependencies. Key files:

- `index.html` - Login page
- `Admin.html` - Superadmin dashboard
- `Cash Manager.html` - Cash management interface
- `Loan Calculator.html` - EMI calculator
- `New Enrollment.html` - Customer registration
- `Finbot4.0.html` - Chatbot interface
- `js/` directory - JavaScript modules for each feature

## Future Enhancements

- Backend integration for multi-user cloud storage
- Advanced reporting and analytics
- Mobile app version
- Integration with banking APIs
- Enhanced security with encryption
- Offline functionality with service workers

## License

© 2024 FinRecord. All Rights Reserved.

## Support

For technical support or feature requests, please contact the development team.


