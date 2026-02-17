// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the page
    init();
});

// Main initialization function
function init() {
    // Add event listeners
    setupEventListeners();
    
    // Initialize components
    initializeComponents();
}

// Set up all event listeners
function setupEventListeners() {
    // CTA Button click event
    const ctaButton = document.getElementById('cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function(e) {
            handleCtaClick(e);
        });
    }
    
    // Navigation link clicks
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            smoothScrollToSection(e.target.getAttribute('href'));
        });
    });
}

// Initialize components
function initializeComponents() {
    // Add any component initialization here
    console.log('Components initialized');
}

// Handle CTA button click
function handleCtaClick(event) {
    event.preventDefault();
    alert('Thank you for clicking the button!');
    
    // You can add more complex functionality here
    // For example, opening a modal, navigating to a page, etc.
}

// Smooth scroll to section
function smoothScrollToSection(targetId) {
    if (targetId.startsWith('#')) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    }
}

// Utility function to show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 20px',
        borderRadius: '4px',
        color: 'white',
        backgroundColor: type === 'error' ? '#e74c3c' : '#3498db',
        zIndex: '1000',
        boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
    });
    
    // Add to document
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        document.body.removeChild(notification);
    }, 3000);
}

// Example of form validation if needed
function validateForm(formData) {
    const errors = [];
    
    // Add validation rules as needed
    if (!formData.email || !isValidEmail(formData.email)) {
        errors.push('Valid email is required');
    }
    
    return {
        isValid: errors.length === 0,
        errors: errors
    };
}

// Helper function to validate email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Export functions if using modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        showNotification,
        validateForm,
        isValidEmail
    };
}