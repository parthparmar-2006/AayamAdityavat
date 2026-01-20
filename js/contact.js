// ===================================
// CONTACT PAGE JAVASCRIPT
// Deep Space & Neon Glass - Premium Interactions
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    initContactPageAnimations();
    initContactForm();
});

// Staggered reveal animations for contact page
function initContactPageAnimations() {
    // Animate contact info items with stagger
    const contactItems = document.querySelectorAll('.contact-info-item');
    contactItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-30px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, 200 + (index * 150));
    });
    
    // Animate social links
    const socialLinks = document.querySelector('.social-links');
    if (socialLinks) {
        socialLinks.style.opacity = '0';
        socialLinks.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            socialLinks.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            socialLinks.style.opacity = '1';
            socialLinks.style.transform = 'translateY(0)';
        }, 700);
    }
    
    // Animate form container
    const formContainer = document.querySelector('.contact-form-container');
    if (formContainer) {
        formContainer.style.opacity = '0';
        formContainer.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            formContainer.style.transition = 'all 0.7s cubic-bezier(0.4, 0, 0.2, 1)';
            formContainer.style.opacity = '1';
            formContainer.style.transform = 'translateY(0)';
        }, 300);
    }
    
    // Animate form groups with stagger
    const formGroups = document.querySelectorAll('.contact-form .form-group');
    formGroups.forEach((group, index) => {
        group.style.opacity = '0';
        group.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            group.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
            group.style.opacity = '1';
            group.style.transform = 'translateY(0)';
        }, 500 + (index * 100));
    });
    
    // Animate social icons
    const socialIcons = document.querySelectorAll('.social-icon');
    socialIcons.forEach((icon, index) => {
        icon.style.opacity = '0';
        icon.style.transform = 'scale(0.8)';
        
        setTimeout(() => {
            icon.style.transition = 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
            icon.style.opacity = '1';
            icon.style.transform = 'scale(1)';
        }, 800 + (index * 80));
    });
}

// Contact form handling
function initContactForm() {
    const form = document.getElementById('contact-form');
    
    if (!form) return;
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name')?.value.trim() || '',
            email: document.getElementById('email')?.value.trim() || '',
            subject: document.getElementById('subject')?.value.trim() || '',
            message: document.getElementById('message')?.value.trim() || '',
            submittedAt: new Date().toISOString()
        };
        
        // Validate form
        if (!validateContactForm(formData)) {
            return;
        }
        
        // Get submit button
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalBtnContent = submitBtn.innerHTML;
        
        // Show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            <svg class="animate-spin" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10" stroke-opacity="0.25"/>
                <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"/>
            </svg>
            Sending...
        `;
        
        try {
            // Simulate API call (replace with actual implementation)
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Show success notification
            const notification = document.getElementById('contactNotification');
            if (notification) {
                showNotification(notification);
            }
            
            // Reset form
            form.reset();
            
            // Log success
            console.log('Contact form submitted:', formData);
            
        } catch (error) {
            console.error('Form submission error:', error);
            alert('There was an error sending your message. Please try again.');
        } finally {
            // Restore button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnContent;
        }
    });
    
    // Add focus effects to inputs
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', () => {
            input.parentElement.classList.remove('focused');
        });
    });
}

// Validate contact form
function validateContactForm(data) {
    if (!data.name || data.name.length < 2) {
        alert('Please enter your full name.');
        return false;
    }
    
    if (!isValidEmail(data.email)) {
        alert('Please enter a valid email address.');
        return false;
    }
    
    if (!data.subject || data.subject.length < 3) {
        alert('Please enter a subject.');
        return false;
    }
    
    if (!data.message || data.message.length < 10) {
        alert('Please enter a message (at least 10 characters).');
        return false;
    }
    
    return true;
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show notification (uses global function if available)
function showNotification(element, duration = 4000) {
    element.classList.add('show');
    
    setTimeout(() => {
        element.classList.remove('show');
    }, duration);
}

// Add spinning animation style
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
    .animate-spin {
        animation: spin 1s linear infinite;
    }
    .form-group.focused label {
        color: var(--neon-pink) !important;
    }
`;
document.head.appendChild(style);
