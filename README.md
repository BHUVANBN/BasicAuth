# Complete Authentication System

A modern, fully-featured authentication system built with Node.js, Express, MongoDB, and a beautiful Google-style frontend.

## ✨ Features

### 🔐 Authentication
- **User Registration** with username, email, and password
- **User Login** with email and password
- **Email Verification** - Users must verify their email before accessing protected features
- **Password Reset** - Forgot password functionality with email reset links
- **Change Password** - Secure password change for authenticated users
- **JWT Token Management** - Secure session management with JSON Web Tokens
- **Logout** - Secure logout with token invalidation

### 🎨 User Interface
- **Modern Google-style Design** - Clean, professional interface
- **Responsive Layout** - Works perfectly on all devices
- **Interactive Forms** - Real-time validation and feedback
- **Dashboard** - User profile management and statistics
- **Modal Dialogs** - Profile editing and password changes
- **Notifications** - Toast-style success/error messages

### 🛡️ Security Features
- **Password Hashing** - Bcrypt with salt rounds
- **Input Validation** - Server-side validation with express-validator
- **Rate Limiting** - Protection against brute force attacks
- **CORS Protection** - Cross-origin request security
- **Email Verification** - Prevents fake account creation
- **Token Expiration** - Automatic session management

### 📧 Email System
- **Welcome Emails** - Account verification emails
- **Password Reset** - Secure password reset links
- **Password Change Confirmation** - Notifications for security changes
- **Professional Templates** - Beautiful HTML email designs

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- Gmail account for sending emails

### 1. Clone and Install
```bash
git clone <repository-url>
cd login
npm install
```

### 2. Environment Setup
Copy the environment file and configure it:
```bash
cp env.example .env
```

Edit `.env` with your configuration:
```env
# Server Configuration
PORT=3000
NODE_ENV=development

# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/auth_system

# JWT Secret (generate a strong random string)
JWT_SECRET=your_super_secret_jwt_key_here

# Email Configuration (Gmail)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password_here
EMAIL_FROM=your_email@gmail.com

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

### 3. Gmail Setup
To use Gmail for sending emails:
1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate a password for "Mail"
   - Use this password in your `.env` file

### 4. Start the Application
```bash
# Development mode with auto-restart
npm run dev

# Production mode
npm start
```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
login/
├── models/
│   └── User.js              # User data model with methods
├── routes/
│   ├── auth.js              # Authentication endpoints
│   └── user.js              # User management endpoints
├── middleware/
│   └── auth.js              # JWT authentication middleware
├── utils/
│   └── emailService.js      # Email sending functionality
├── public/
│   ├── index.html           # Main application page
│   ├── styles.css           # Modern CSS styling
│   └── script.js            # Frontend JavaScript
├── server.js                # Express server setup
├── package.json             # Dependencies and scripts
└── README.md                # This file
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/verify-email/:token` - Email verification
- `POST /api/auth/resend-verification` - Resend verification email
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password with token
- `POST /api/auth/logout` - User logout

### User Management
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile
- `PUT /api/user/change-password` - Change password
- `DELETE /api/user/account` - Deactivate account
- `GET /api/user/stats` - Get user statistics

## 🎯 Usage Examples

### User Registration Flow
1. User fills out registration form
2. System creates account and sends verification email
3. User clicks verification link in email
4. Account is verified and user can login

### Password Reset Flow
1. User clicks "Forgot password?"
2. User enters email address
3. System sends reset link via email
4. User clicks link and sets new password
5. User can login with new password

### Profile Management
1. User logs in and sees dashboard
2. User can edit profile information
3. User can change password securely
4. All changes are saved and confirmed

## 🛠️ Customization

### Styling
- Modify `public/styles.css` to change colors, fonts, and layout
- The design uses CSS custom properties for easy theming
- Responsive breakpoints are defined for mobile optimization

### Email Templates
- Edit `utils/emailService.js` to customize email content
- Modify HTML templates for different email types
- Add new email types as needed

### Validation Rules
- Update validation rules in route files
- Modify password requirements, username rules, etc.
- Add custom validation middleware

## 🔒 Security Considerations

- **JWT Secret**: Use a strong, random string for JWT_SECRET
- **Password Policy**: Enforce strong password requirements
- **Rate Limiting**: Adjust rate limits based on your needs
- **Email Verification**: Keep email verification enabled
- **HTTPS**: Use HTTPS in production
- **Environment Variables**: Never commit sensitive data to version control

## 🚀 Deployment

### Heroku
```bash
heroku create your-app-name
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_jwt_secret
heroku config:set EMAIL_USER=your_email
heroku config:set EMAIL_PASS=your_app_password
git push heroku main
```

### Docker
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

### Environment Variables
Make sure to set all required environment variables in your production environment:
- `MONGODB_URI`
- `JWT_SECRET`
- `EMAIL_USER`
- `EMAIL_PASS`
- `EMAIL_FROM`
- `FRONTEND_URL`

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Check if MongoDB is running
   - Verify connection string in `.env`
   - Ensure network access if using cloud MongoDB

2. **Email Not Sending**
   - Verify Gmail credentials
   - Check if 2FA is enabled
   - Use App Password, not regular password
   - Check spam folder

3. **JWT Token Issues**
   - Ensure JWT_SECRET is set
   - Check token expiration
   - Verify Authorization header format

4. **CORS Errors**
   - Update FRONTEND_URL in `.env`
   - Check browser console for specific errors

### Debug Mode
Enable debug logging by setting:
```env
NODE_ENV=development
DEBUG=*
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with Express.js and MongoDB
- Styled with modern CSS and Google Fonts
- Icons from Font Awesome
- Security best practices from OWASP

## 📞 Support

If you encounter any issues or have questions:
1. Check the troubleshooting section
2. Review the API documentation
3. Open an issue on GitHub
4. Check the console logs for errors

---

**Happy coding! 🚀**
