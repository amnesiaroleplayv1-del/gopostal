// ===== AUTH.JS - Authentication Logic =====

/**
 * Handle login form submission
 * Sends credentials to backend for secure verification
 */
document.getElementById('loginForm')?.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorElement = document.getElementById('loginError');

    // Clear previous error messages
    errorElement.textContent = '';

    try {
        // Send login request to backend
        const response = await fetch('/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });

        if (response.ok) {
            // Login successful
            alert('Login successful! Redirecting to dashboard...');
            // Store session token (if returned by backend)
            const data = await response.json();
            if (data.token) {
                localStorage.setItem('sessionToken', data.token);
            }
            closeLoginModal();
            // Redirect to dashboard
            window.location.href = '/dashboard';
        } else {
            // Login failed
            const error = await response.text();
            errorElement.textContent = 'Invalid username or password';
            console.error('Login error:', error);
        }
    } catch (error) {
        errorElement.textContent = 'An error occurred. Please try again.';
        console.error('Login request error:', error);
    }

    // Clear password field for security
    document.getElementById('password').value = '';
});

/**
 * Check if user is logged in on page load
 */
window.addEventListener('load', function() {
    const token = localStorage.getItem('sessionToken');
    
    if (token) {
        // User is logged in - update UI
        const userBtn = document.querySelector('.user-btn');
        userBtn.textContent = '👤 Logout';
        userBtn.onclick = function() {
            logout();
        };
    }
});

/**
 * Logout function
 */
function logout() {
    localStorage.removeItem('sessionToken');
    
    fetch('/logout', {
        method: 'POST'
    }).then(() => {
        alert('Logged out successfully');
        window.location.href = '/';
    }).catch(error => {
        console.error('Logout error:', error);
    });
}

console.log('✅ Auth.js loaded successfully');