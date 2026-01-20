// ===================================
// MOBILE MENU HANDLER
// Premium Slide-Out Navigation
// ===================================

class MobileMenu {
    constructor() {
        this.isOpen = false;
        this.menuBtn = null;
        this.menuOverlay = null;
        this.menuPanel = null;
        this.menuLinks = null;
        
        this.init();
    }
    
    init() {
        this.createMenuButton();
        this.createMenuPanel();
        this.bindEvents();
    }
    
    createMenuButton() {
        // Create hamburger button
        this.menuBtn = document.createElement('button');
        this.menuBtn.className = 'mobile-menu-btn';
        this.menuBtn.setAttribute('aria-label', 'Open menu');
        this.menuBtn.setAttribute('aria-expanded', 'false');
        this.menuBtn.innerHTML = `
            <span class="menu-icon">
                <span class="menu-line"></span>
                <span class="menu-line"></span>
                <span class="menu-line"></span>
            </span>
        `;
        
        // Find nav container and append
        const navContainer = document.querySelector('.nav-container');
        if (navContainer) {
            navContainer.appendChild(this.menuBtn);
        }
    }
    
    createMenuPanel() {
        // Create overlay
        this.menuOverlay = document.createElement('div');
        this.menuOverlay.className = 'mobile-menu-overlay';
        
        // Create panel
        this.menuPanel = document.createElement('div');
        this.menuPanel.className = 'mobile-menu-panel';
        
        // Get current nav links
        const navLinks = document.querySelector('.nav-links');
        const links = navLinks ? navLinks.querySelectorAll('.nav-link') : [];
        
        // Build menu content
        let linksHTML = '';
        links.forEach((link, index) => {
            const href = link.getAttribute('href');
            const text = link.textContent;
            const isActive = link.classList.contains('active') ? 'active' : '';
            linksHTML += `
                <a href="${href}" class="mobile-nav-link ${isActive}" style="--delay: ${index * 0.1}s">
                    <span class="link-text">${text}</span>
                    <span class="link-arrow">→</span>
                </a>
            `;
        });
        
        this.menuPanel.innerHTML = `
            <div class="mobile-menu-header">
                <div class="mobile-logo">
                    <span class="logo-bars">
                        <span></span>
                        <span></span>
                        <span></span>
                    </span>
                    <span class="logo-text">EventHub</span>
                </div>
                <button class="mobile-menu-close" aria-label="Close menu">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M18 6 6 18"></path>
                        <path d="m6 6 12 12"></path>
                    </svg>
                </button>
            </div>
            <nav class="mobile-nav">
                ${linksHTML}
            </nav>
            <div class="mobile-menu-footer">
                <div class="mobile-social">
                    <a href="#" class="social-link" aria-label="Twitter">
                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
                    </a>
                    <a href="#" class="social-link" aria-label="Instagram">
                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153.509.5.902 1.105 1.153 1.772.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 01-1.153 1.772c-.5.508-1.105.902-1.772 1.153-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 01-1.772-1.153 4.904 4.904 0 01-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.066.217-1.79.465-2.428a4.88 4.88 0 011.153-1.772A4.897 4.897 0 015.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 1.802c-2.67 0-2.986.01-4.04.058-.976.045-1.505.207-1.858.344-.466.182-.8.398-1.15.748-.35.35-.566.684-.748 1.15-.137.353-.3.882-.344 1.857-.048 1.055-.058 1.37-.058 4.041 0 2.67.01 2.986.058 4.04.045.976.207 1.505.344 1.858.182.466.399.8.748 1.15.35.35.684.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058 2.67 0 2.987-.01 4.04-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.684.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041 0-2.67-.01-2.986-.058-4.04-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.055-.048-1.37-.058-4.041-.058zm0 3.063a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 8.468a3.333 3.333 0 100-6.666 3.333 3.333 0 000 6.666zm6.538-8.671a1.2 1.2 0 11-2.4 0 1.2 1.2 0 012.4 0z"/></svg>
                    </a>
                    <a href="#" class="social-link" aria-label="LinkedIn">
                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                    </a>
                </div>
                <p class="mobile-copyright">© 2026 EventHub</p>
            </div>
        `;
        
        document.body.appendChild(this.menuOverlay);
        document.body.appendChild(this.menuPanel);
        
        this.menuLinks = this.menuPanel.querySelectorAll('.mobile-nav-link');
    }
    
    bindEvents() {
        // Toggle menu
        this.menuBtn.addEventListener('click', () => this.toggle());
        
        // Close on overlay click
        this.menuOverlay.addEventListener('click', () => this.close());
        
        // Close button
        const closeBtn = this.menuPanel.querySelector('.mobile-menu-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.close());
        }
        
        // Close on link click
        this.menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                setTimeout(() => this.close(), 150);
            });
        });
        
        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.close();
            }
        });
        
        // Handle resize
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768 && this.isOpen) {
                this.close();
            }
        });
    }
    
    toggle() {
        if (this.isOpen) {
            this.close();
        } else {
            this.open();
        }
    }
    
    open() {
        this.isOpen = true;
        this.menuBtn.classList.add('active');
        this.menuBtn.setAttribute('aria-expanded', 'true');
        this.menuOverlay.classList.add('active');
        this.menuPanel.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Animate links
        this.menuLinks.forEach((link, index) => {
            setTimeout(() => {
                link.classList.add('visible');
            }, 100 + index * 50);
        });
    }
    
    close() {
        this.isOpen = false;
        this.menuBtn.classList.remove('active');
        this.menuBtn.setAttribute('aria-expanded', 'false');
        this.menuOverlay.classList.remove('active');
        this.menuPanel.classList.remove('active');
        document.body.style.overflow = '';
        
        // Reset link animations
        this.menuLinks.forEach(link => {
            link.classList.remove('visible');
        });
    }
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    window.mobileMenu = new MobileMenu();
});
