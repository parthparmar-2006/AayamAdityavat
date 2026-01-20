// ===================================
// GLOBAL JAVASCRIPT
// Deep Space & Neon Glass - Premium Interactions
// ===================================

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Navbar scroll effect with glassmorphism enhancement
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Scroll animations with staggered reveal
function handleScrollAnimations() {
    const elements = document.querySelectorAll('.scroll-animate');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add stagger effect
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    elements.forEach(el => observer.observe(el));
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    handleScrollAnimations();
    initMicroInteractions();
});

// Utility function to show notification with neon glow
function showNotification(element, duration = 4000) {
    element.classList.add('show');
    
    setTimeout(() => {
        element.classList.remove('show');
    }, duration);
}

// Micro-interactions for premium feel
function initMicroInteractions() {
    // Add subtle hover sound effect class
    const interactiveElements = document.querySelectorAll('.event-card, .contact-info-item, .nav-link, .social-icon');
    
    interactiveElements.forEach((element) => {
        element.addEventListener('mouseenter', () => {
            element.style.transition = 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
        });
    });
    
    // Stagger animation for contact info items
    const contactItems = document.querySelectorAll('.contact-info-item');
    contactItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-30px)';
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        item.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
                        item.style.opacity = '1';
                        item.style.transform = 'translateX(0)';
                    }, index * 150);
                    observer.unobserve(item);
                }
            });
        }, { threshold: 0.2 });
        
        observer.observe(item);
    });
    
    // Form group focus animations
    const formGroups = document.querySelectorAll('.form-group');
    formGroups.forEach(group => {
        const input = group.querySelector('input, textarea');
        const label = group.querySelector('label');
        
        if (input && label) {
            input.addEventListener('focus', () => {
                label.style.color = 'var(--neon-cyan)';
                label.style.transition = 'color 0.3s ease';
            });
            
            input.addEventListener('blur', () => {
                label.style.color = '';
            });
        }
    });
}

// Add animation classes to elements as they appear
function animateOnScroll() {
    const elements = document.querySelectorAll('.event-card, .contact-info-item, .form-group');
    
    elements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.1}s`;
    });
}

// Floating button click handler
document.addEventListener('DOMContentLoaded', () => {
    const floatingBtn = document.getElementById('floatingRegBtn');
    if (floatingBtn) {
        floatingBtn.addEventListener('click', () => {
            const registrationSection = document.getElementById('registration');
            if (registrationSection) {
                registrationSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
});