// Global variables
let currentUser = null;
let authToken = localStorage.getItem('authToken');

// API base URL
const API_BASE_URL = '/api';

// DOM elements
const forms = {
    login: document.getElementById('loginForm'),
    register: document.getElementById('registerForm'),
    forgotPassword: document.getElementById('forgotPasswordForm'),
    resetPassword: document.getElementById('resetPasswordForm'),
    dashboard: document.getElementById('dashboard'),
    profileModal: document.getElementById('profileModal'),
    changePasswordModal: document.getElementById('changePasswordModal')
};

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
});

function initializeApp() {
    if (authToken) {
        // Check if token is valid
        checkAuthStatus();
    } else {
        showLogin();
    }
}

function setupEventListeners() {
    // Login form
    document.getElementById('loginFormElement').addEventListener('submit', handleLogin);
    
    // Register form
    document.getElementById('registerFormElement').addEventListener('submit', handleRegister);
    
    // Forgot password form
    document.getElementById('forgotPasswordFormElement').addEventListener('submit', handleForgotPassword);
    
    // Reset password form
    document.getElementById('resetPasswordFormElement').addEventListener('submit', handleResetPassword);
    
    // Profile form
    document.getElementById('profileForm').addEventListener('submit', handleProfileUpdate);
    
    // Change password form
    document.getElementById('changePasswordForm').addEventListener('submit', handleChangePassword);
}

// Authentication functions
async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    try {
        showLoading('loginFormElement');
        
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            authToken = data.token;
            currentUser = data.user;
            
            localStorage.setItem('authToken', authToken);
            localStorage.setItem('user', JSON.stringify(currentUser));
            
            showNotification('Login successful!', 'success');
            showDashboard();
        } else {
            showNotification(data.message || 'Login failed', 'error');
        }
    } catch (error) {
        console.error('Login error:', error);
        showNotification('An error occurred during login', 'error');
    } finally {
        hideLoading('loginFormElement');
    }
}

async function handleRegister(e) {
    e.preventDefault();
    
    const username = document.getElementById('registerUsername').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    try {
        showLoading('registerFormElement');
        
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, email, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            showNotification(data.message, 'success');
            showLogin();
        } else {
            if (data.errors) {
                const errorMessage = data.errors.map(err => err.msg).join(', ');
                showNotification(errorMessage, 'error');
            } else {
                showNotification(data.message || 'Registration failed', 'error');
            }
        }
    } catch (error) {
        console.error('Registration error:', error);
        showNotification('An error occurred during registration', 'error');
    } finally {
        hideLoading('registerFormElement');
    }
}

async function handleForgotPassword(e) {
    e.preventDefault();
    
    const email = document.getElementById('forgotEmail').value;
    
    try {
        showLoading('forgotPasswordFormElement');
        
        const response = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            showNotification(data.message, 'success');
            showLogin();
        } else {
            showNotification(data.message || 'Failed to send reset email', 'error');
        }
    } catch (error) {
        console.error('Forgot password error:', error);
        showNotification('An error occurred', 'error');
    } finally {
        hideLoading('forgotPasswordFormElement');
    }
}

async function handleResetPassword(e) {
    e.preventDefault();
    
    const newPassword = document.getElementById('newPassword').value;
    const confirmNewPassword = document.getElementById('confirmNewPassword').value;
    
    if (newPassword !== confirmNewPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    // Get token from URL
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    
    if (!token) {
        showNotification('Invalid reset token', 'error');
        return;
    }
    
    try {
        showLoading('resetPasswordFormElement');
        
        const response = await fetch(`${API_BASE_URL}/auth/reset-password`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ token, password: newPassword })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            showNotification(data.message, 'success');
            showLogin();
        } else {
            showNotification(data.message || 'Password reset failed', 'error');
        }
    } catch (error) {
        console.error('Reset password error:', error);
        showNotification('An error occurred', 'error');
    } finally {
        hideLoading('resetPasswordFormElement');
    }
}

async function handleProfileUpdate(e) {
    e.preventDefault();
    
    const username = document.getElementById('profileUsername').value;
    
    try {
        const response = await fetch(`${API_BASE_URL}/user/profile`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify({ username })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            currentUser = data.user;
            localStorage.setItem('user', JSON.stringify(currentUser));
            
            updateDashboardUserInfo();
            showNotification('Profile updated successfully', 'success');
            closeProfile();
        } else {
            showNotification(data.message || 'Profile update failed', 'error');
        }
    } catch (error) {
        console.error('Profile update error:', error);
        showNotification('An error occurred', 'error');
    }
}

async function handleChangePassword(e) {
    e.preventDefault();
    
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPasswordChange').value;
    const confirmNewPassword = document.getElementById('confirmNewPasswordChange').value;
    
    if (newPassword !== confirmNewPassword) {
        showNotification('New passwords do not match', 'error');
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/user/change-password`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify({ currentPassword, newPassword })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            showNotification(data.message, 'success');
            closeChangePassword();
            // Clear password fields
            document.getElementById('currentPassword').value = '';
            document.getElementById('newPasswordChange').value = '';
            document.getElementById('confirmNewPasswordChange').value = '';
        } else {
            showNotification(data.message || 'Password change failed', 'error');
        }
    } catch (error) {
        console.error('Change password error:', error);
        showNotification('An error occurred', 'error');
    }
}

async function checkAuthStatus() {
    try {
        const response = await fetch(`${API_BASE_URL}/user/profile`, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        
        if (response.ok) {
            const data = await response.json();
            currentUser = data.user;
            localStorage.setItem('user', JSON.stringify(currentUser));
            showDashboard();
        } else {
            // Token is invalid, clear it
            localStorage.removeItem('authToken');
            localStorage.removeItem('user');
            authToken = null;
            currentUser = null;
            showLogin();
        }
    } catch (error) {
        console.error('Auth check error:', error);
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        authToken = null;
        currentUser = null;
        showLogin();
    }
}

async function logout() {
    try {
        await fetch(`${API_BASE_URL}/auth/logout`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
    } catch (error) {
        console.error('Logout error:', error);
    }
    
    // Clear local storage and state
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    authToken = null;
    currentUser = null;
    
    showNotification('Logged out successfully', 'success');
    showLogin();
}

// UI functions
function showLogin() {
    hideAllForms();
    forms.login.classList.remove('hidden');
}

function showRegister() {
    hideAllForms();
    forms.register.classList.remove('hidden');
}

function showForgotPassword() {
    hideAllForms();
    forms.forgotPassword.classList.remove('hidden');
}

function showDashboard() {
    hideAllForms();
    forms.dashboard.classList.remove('hidden');
    updateDashboardUserInfo();
}

function showProfile() {
    forms.profileModal.classList.remove('hidden');
    document.getElementById('profileUsername').value = currentUser.username;
}

function closeProfile() {
    forms.profileModal.classList.add('hidden');
}

function showChangePassword() {
    forms.changePasswordModal.classList.remove('hidden');
}

function closeChangePassword() {
    forms.changePasswordModal.classList.add('hidden');
}

function hideAllForms() {
    Object.values(forms).forEach(form => {
        if (form) form.classList.add('hidden');
    });
}

function updateDashboardUserInfo() {
    if (!currentUser) return;
    
    document.getElementById('navUsername').textContent = currentUser.username;
    document.getElementById('dashboardUsername').textContent = currentUser.username;
    
    // Update email status
    const emailStatus = document.getElementById('emailStatus');
    if (currentUser.isEmailVerified) {
        emailStatus.textContent = 'Verified ✓';
        emailStatus.style.color = '#34a853';
    } else {
        emailStatus.textContent = 'Not Verified ✗';
        emailStatus.style.color = '#ea4335';
    }
    
    // Update last login
    const lastLogin = document.getElementById('lastLogin');
    if (currentUser.lastLogin) {
        lastLogin.textContent = new Date(currentUser.lastLogin).toLocaleDateString();
    } else {
        lastLogin.textContent = 'Never';
    }
    
    // Update member since
    const memberSince = document.getElementById('memberSince');
    if (currentUser.createdAt) {
        memberSince.textContent = new Date(currentUser.createdAt).toLocaleDateString();
    } else {
        memberSince.textContent = 'Unknown';
    }
}

// Utility functions
function showNotification(message, type = 'info') {
    const notification = document.getElementById('notification');
    const messageElement = notification.querySelector('.notification-message');
    
    notification.className = `notification ${type}`;
    messageElement.textContent = message;
    
    notification.classList.remove('hidden');
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.classList.add('hidden');
        }, 300);
    }, 3000);
}

function showLoading(formId) {
    const form = document.getElementById(formId);
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;
    
    submitButton.disabled = true;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
    
    // Store original text for restoration
    submitButton.dataset.originalText = originalText;
}

function hideLoading(formId) {
    const form = document.getElementById(formId);
    const submitButton = form.querySelector('button[type="submit"]');
    
    submitButton.disabled = false;
    submitButton.innerHTML = submitButton.dataset.originalText || 'Submit';
}

// Check if we're on a password reset page
if (window.location.search.includes('token=')) {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    
    if (token) {
        showResetPassword();
    }
}

function showResetPassword() {
    hideAllForms();
    forms.resetPassword.classList.remove('hidden');
}

// Close modals when clicking outside
window.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        e.target.classList.add('hidden');
    }
});

// Handle escape key to close modals
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.add('hidden');
        });
    }
});
