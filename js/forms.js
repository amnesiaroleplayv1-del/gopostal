// ===== FORMS.JS - Form Handling and Validation =====

/**
 * Handle client registration form submission
 * Sends data to backend, which forwards to Discord webhook
 */
document.getElementById('clientRegistrationForm')?.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const messageElement = document.getElementById('formMessage');
    
    // Convert FormData to object
    const data = {
        fullName: formData.get('fullName'),
        companyName: formData.get('companyName'),
        grade: formData.get('grade'),
        specialties: formData.get('specialties'),
        description: formData.get('description'),
        orderVolume: formData.get('orderVolume'),
        orderCount: formData.get('orderCount')
    };

    // Basic validation
    if (!validateClientForm(data)) {
        messageElement.style.color = 'red';
        messageElement.textContent = 'Please fill in all fields correctly';
        return;
    }

    try {
        // Send form data to backend
        const response = await fetch('/api/client-registration', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            messageElement.style.color = 'green';
            messageElement.textContent = '✅ Registration successful! We will contact you shortly.';
            
            // Reset form
            document.getElementById('clientRegistrationForm').reset();
            
            // Clear message after 5 seconds
            setTimeout(() => {
                messageElement.textContent = '';
            }, 5000);
        } else {
            messageElement.style.color = 'red';
            messageElement.textContent = 'An error occurred. Please try again.';
            console.error('Registration error:', await response.text());
        }
    } catch (error) {
        messageElement.style.color = 'red';
        messageElement.textContent = 'Network error. Please try again.';
        console.error('Form submission error:', error);
    }
});

/**
 * Validate client registration form
 * @param {Object} data - Form data object
 * @returns {boolean} - True if valid, false otherwise
 */
function validateClientForm(data) {
    // Check if all required fields are filled
    if (!data.fullName || !data.companyName || !data.grade || 
        !data.specialties || !data.description || !data.orderVolume || !data.orderCount) {
        return false;
    }

    // Validate name format (at least 3 characters)
    if (data.fullName.length < 3) {
        return false;
    }

    // Validate company name format
    if (data.companyName.length < 3) {
        return false;
    }

    // Validate order count is a number
    if (isNaN(data.orderCount) || data.orderCount < 1) {
        return false;
    }

    return true;
}

/**
 * Add real-time validation to form fields
 */
function setupFormValidation() {
    const form = document.getElementById('clientRegistrationForm');
    if (!form) return;

    const inputs = form.querySelectorAll('input, textarea, select');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });

        input.addEventListener('focus', function() {
            this.style.borderColor = '#ddd';
        });
    });
}

/**
 * Validate individual form field
 * @param {HTMLElement} field - The form field to validate
 */
function validateField(field) {
    let isValid = true;
    let errorMessage = '';

    switch (field.name) {
        case 'fullName':
            if (field.value.length < 3) {
                isValid = false;
                errorMessage = 'Name must be at least 3 characters';
            }
            break;
        case 'companyName':
            if (field.value.length < 3) {
                isValid = false;
                errorMessage = 'Company name must be at least 3 characters';
            }
            break;
        case 'orderCount':
            if (isNaN(field.value) || field.value < 1) {
                isValid = false;
                errorMessage = 'Order count must be a positive number';
            }
            break;
        case 'email':
            if (!isValidEmail(field.value)) {
                isValid = false;
                errorMessage = 'Invalid email address';
            }
            break;
    }

    if (!isValid) {
        field.style.borderColor = '#c41e3a';
        field.title = errorMessage;
    } else {
        field.style.borderColor = '#28a745';
        field.title = '';
    }

    return isValid;
}

/**
 * Validate email format
 * @param {string} email - Email address to validate
 * @returns {boolean} - True if valid, false otherwise
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Initialize form validation on page load
document.addEventListener('DOMContentLoaded', setupFormValidation);

console.log('✅ Forms.js loaded successfully');