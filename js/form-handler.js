// ===================================
// FORM SUBMISSION HANDLER WITH SUPABASE
// Aayam - IMNU Business & Management Fest
// ===================================

// Get event details from the eventsData (loaded in event-detail.js)
function getCurrentEventDetails() {
    if (typeof eventsData !== 'undefined' && typeof getEventId === 'function') {
        const eventId = getEventId();
        return eventsData[eventId] || null;
    }
    return null;
}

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
        
        // Get event details
        const eventDetails = getCurrentEventDetails();
        const teamSize = eventDetails ? eventDetails.teamSize : 1;
        const teamType = eventDetails ? eventDetails.teamType : 'individual';
        
        // Build participant data
        const participants = [];
        
        for (let i = 1; i <= teamSize; i++) {
            const participant = getParticipantData(i);
            if (participant) {
                participants.push(participant);
            }
        }
        
        // Get form data
        const formData = {
            eventId: getEventIdFromUrl(),
            eventTitle: document.getElementById('event-title')?.textContent || 'Unknown Event',
            teamType: teamType,
            teamSize: teamSize,
            participants: participants,
            submittedAt: new Date().toISOString()
        };
        
        // Validate form data
        if (!validateRegistrationData(formData)) {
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

// Get participant data from form
function getParticipantData(participantNumber) {
    const section = document.getElementById(`participant-${participantNumber}-section`);
    if (!section || section.style.display === 'none') {
        return null;
    }
    
    const nameInput = document.getElementById(`participant-${participantNumber}-name`);
    const institutionTypeSelect = document.getElementById(`participant-${participantNumber}-institution-type`);
    const nirmaInstituteSelect = document.getElementById(`participant-${participantNumber}-nirma-institute`);
    const externalInstitutionInput = document.getElementById(`participant-${participantNumber}-external-institution`);
    const emailInput = document.getElementById(`participant-${participantNumber}-email`);
    const phoneInput = document.getElementById(`participant-${participantNumber}-phone`);
    
    const institutionType = institutionTypeSelect?.value || '';
    let institution = '';
    
    if (institutionType === 'nirma') {
        institution = nirmaInstituteSelect?.value || '';
    } else if (institutionType === 'external') {
        institution = externalInstitutionInput?.value?.trim() || '';
    }
    
    return {
        name: nameInput?.value?.trim() || '',
        institutionType: institutionType,
        institution: institution,
        email: emailInput?.value?.trim() || '',
        phone: phoneInput?.value?.trim() || '',
        isTeamLeader: participantNumber === 1
    };
}

// Validate registration data
function validateRegistrationData(data) {
    if (!data.participants || data.participants.length === 0) {
        alert('Please fill in participant details.');
        return false;
    }
    
    // Collect all emails for uniqueness check
    const emails = [];
    
    for (let i = 0; i < data.participants.length; i++) {
        const p = data.participants[i];
        const num = i + 1;
        
        if (!p.name || p.name.length < 2) {
            alert(`Please enter a valid name for Participant ${num}.`);
            return false;
        }
        
        if (!p.institutionType) {
            alert(`Please select institution type for Participant ${num}.`);
            return false;
        }
        
        if (p.institutionType === 'nirma' && !p.institution) {
            alert(`Please select Nirma institute for Participant ${num}.`);
            return false;
        }
        
        if (p.institutionType === 'external' && (!p.institution || p.institution.length < 2)) {
            alert(`Please enter institution name for Participant ${num}.`);
            return false;
        }
        
        if (!isValidEmail(p.email)) {
            alert(`Please enter a valid email address for Participant ${num}.`);
            return false;
        }
        
        // Check Nirma email requirement
        if (p.institutionType === 'nirma' && !p.email.endsWith('@nirmauni.ac.in')) {
            alert(`Participant ${num}: Nirma students must use @nirmauni.ac.in email address.`);
            return false;
        }
        
        // Check for duplicate emails within the same registration
        const emailLower = p.email.toLowerCase();
        if (emails.includes(emailLower)) {
            alert(`Duplicate email detected: ${p.email}. Each participant must have a unique email address.`);
            return false;
        }
        emails.push(emailLower);
        
        if (!p.phone || p.phone.length < 10) {
            alert(`Please enter a valid phone number for Participant ${num}.`);
            return false;
        }
    }
    
    return true;
}

// Get event ID from URL
function getEventIdFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id') || '1';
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