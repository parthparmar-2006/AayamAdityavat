// ===================================
// FORM SUBMISSION HANDLER WITH SUPABASE
// ===================================

// Handle event registration form submission
function handleRegistrationForm() {
    const form = document.getElementById('registration-form');
    
    if (!form) return;
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get submit button
        const submitBtn = form.querySelector('.btn-register');
        const originalText = submitBtn.innerHTML;
        
        // Disable button and show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<svg style="animation: spin 1s linear infinite; display: inline-block;" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10" opacity="0.25"/><path d="M12 2a10 10 0 0 1 10 10" opacity="0.75"/></svg> Submitting...';
        
        // Get form data
        const formData = {
            eventId: getEventId(),
            eventTitle: document.getElementById('event-title').textContent,
            fullName: document.getElementById('full-name').value.trim(),
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            company: document.getElementById('company').value.trim(),
            address: document.getElementById('address').value.trim(),
            dietary: document.getElementById('dietary').value.trim(),
            comments: document.getElementById('comments').value.trim()
        };
        
        
        // Validate form data
        if (!validateFormData(formData)) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            return;
        }
        
        try {
            // Save to Supabase
            const result = await saveRegistration(formData);
            
            if (!result.success) {
                throw new Error(result.error || 'Failed to save registration');
            }
            
            // Show success notification
            showSuccessNotification();
            
            // Reset form
            form.reset();
            
            // Redirect to home page after 3 seconds
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 3000);
            
        } catch (error) {
            console.error('Registration error:', error);
            
            // Show error message
            const errorMsg = error.message || 'There was an error processing your registration. Please try again.';
            alert(errorMsg);
            
        } finally {
            // Reset button state
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }
    });
}

// Handle contact form submission
function handleContactForm() {
    const form = document.getElementById('contact-form');
    
    if (!form) return;
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get submit button
        const submitBtn = form.querySelector('.btn-submit');
        const originalText = submitBtn.innerHTML;
        
        // Disable button
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<svg style="animation: spin 1s linear infinite; display: inline-block;" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10" opacity="0.25"/><path d="M12 2a10 10 0 0 1 10 10" opacity="0.75"/></svg> Sending...';
        
        // Get form data - use the actual IDs from contact.html
        const formData = {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            subject: document.getElementById('subject').value.trim(),
            message: document.getElementById('message').value.trim()
        };
        
        // Validate form data
        if (!validateContactFormData(formData)) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            return;
        }
        
        try {
            // Save to Supabase
            const result = await saveContactMessage(formData);
            
            if (!result.success) {
                throw new Error(result.error || 'Failed to send message');
            }
            
            // Show success notification
            const notification = document.getElementById('contactNotification');
            if (notification) {
                notification.classList.add('show');
                setTimeout(() => notification.classList.remove('show'), 4000);
            }
            
            // Reset form
            form.reset();
            
        } catch (error) {
            console.error('Contact form error:', error);
            alert(error.message || 'There was an error sending your message. Please try again.');
            
        } finally {
            // Reset button state
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }
    });
}

// Validate registration form data
function validateFormData(data) {
    if (!data.fullName || data.fullName.length < 2) {
        alert('Please enter a valid name.');
        return false;
    }
    
    if (!isValidEmail(data.email)) {
        alert('Please enter a valid email address.');
        return false;
    }
    
    if (!data.phone || data.phone.length < 10) {
        alert('Please enter a valid phone number.');
        return false;
    }
    
    if (!data.address || data.address.length < 10) {
        alert('Please enter a valid address.');
        return false;
    }
    
    return true;
}

// Validate contact form data
function validateContactFormData(data) {
    if (!data.name || data.name.length < 2) {
        alert('Please enter a valid name.');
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

// Show success notification
function showSuccessNotification() {
    const notification = document.getElementById('successNotification');
    if (notification) {
        notification.classList.add('show');
        setTimeout(() => notification.classList.remove('show'), 4000);
    }
}

// Get event ID from URL
function getEventId() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id') || '1';
}

// Add spinning animation for loading states
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);

// ===================================
// INITIALIZE FORMS
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    handleRegistrationForm();
    handleContactForm();
});