// ===== MAIN.JS - General Interactivity =====

/**
 * Toggle FAQ items - expand/collapse functionality
 * @param {HTMLElement} element - The FAQ question button
 */
function toggleFAQ(element) {
    const faqItem = element.parentElement;
    const isActive = faqItem.classList.contains('active');

    // Close all other FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });

    // Toggle current item
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

/**
 * Toggle login modal visibility
 */
function toggleLoginModal() {
    const modal = document.getElementById('loginModal');
    modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
}

/**
 * Close login modal
 */
function closeLoginModal() {
    document.getElementById('loginModal').style.display = 'none';
}

/**
 * Search functionality - filter content
 */
document.getElementById('searchBar')?.addEventListener('keyup', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    
    // Search in FAQ
    document.querySelectorAll('.faq-question').forEach(question => {
        const text = question.textContent.toLowerCase();
        question.parentElement.style.display = text.includes(searchTerm) ? 'block' : 'none';
    });

    // Search in methods
    document.querySelectorAll('.method-card').forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(searchTerm) ? 'block' : 'none';
    });

    // Reset FAQ state if search is cleared
    if (searchTerm === '') {
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });
    }
});

/**
 * Handle tracking form submission
 */
document.getElementById('trackingForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const trackingNumber = e.target.querySelector('input').value;
    
    if (trackingNumber) {
        // Here you would typically fetch tracking data from the backend
        alert(`Searching for tracking number: ${trackingNumber}`);
        // In production, this would be:
        // fetch('/api/track', { method: 'POST', body: JSON.stringify({ trackingNumber }) })
    }
});

/**
 * Close modal when clicking outside of it
 */
window.addEventListener('click', function(event) {
    const modal = document.getElementById('loginModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

console.log('✅ Main.js loaded successfully');