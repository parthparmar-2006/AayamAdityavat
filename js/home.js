// ===================================
// HOME PAGE JAVASCRIPT
// Deep Space & Neon Glass - Staggered Reveals
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    // Staggered reveal animation for event cards
    const eventCards = document.querySelectorAll('.event-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add stagger delay based on card index
                const cardIndex = Array.from(eventCards).indexOf(entry.target);
                entry.target.style.transitionDelay = `${cardIndex * 0.1}s`;
                entry.target.classList.add('card-visible');
                cardObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Initialize cards with hidden state and observe
    eventCards.forEach((card) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(40px)';
        card.style.transition = 'all 0.7s cubic-bezier(0.4, 0, 0.2, 1)';
        cardObserver.observe(card);
    });
    
    // Add CSS class for visible cards
    const style = document.createElement('style');
    style.textContent = `
        .event-card.card-visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
    
    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const heroContent = document.querySelector('.hero-content');
            if (heroContent && scrolled < window.innerHeight) {
                heroContent.style.transform = `translateY(${scrolled * 0.4}px)`;
                heroContent.style.opacity = 1 - (scrolled / (window.innerHeight * 0.8));
            }
        });
    }
    
    // Add click event to event cards for better mobile experience
    eventCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Only trigger if not clicking on the "Learn More" link
            if (!e.target.classList.contains('event-link')) {
                const link = card.querySelector('.event-link');
                if (link) {
                    window.location.href = link.href;
                }
            }
        });
    });
    
    // Section header stagger animation
    const sectionHeader = document.querySelector('.section-header');
    if (sectionHeader) {
        const headerObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const title = entry.target.querySelector('.section-title');
                    const subtitle = entry.target.querySelector('.section-subtitle');
                    
                    if (title) {
                        title.style.opacity = '0';
                        title.style.transform = 'translateY(30px)';
                        title.style.transition = 'all 0.8s ease-out';
                        setTimeout(() => {
                            title.style.opacity = '1';
                            title.style.transform = 'translateY(0)';
                        }, 100);
                    }
                    
                    if (subtitle) {
                        subtitle.style.opacity = '0';
                        subtitle.style.transform = 'translateY(20px)';
                        subtitle.style.transition = 'all 0.8s ease-out';
                        setTimeout(() => {
                            subtitle.style.opacity = '1';
                            subtitle.style.transform = 'translateY(0)';
                        }, 300);
                    }
                    
                    headerObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        
        headerObserver.observe(sectionHeader);
    }
});