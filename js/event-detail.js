// ===================================
// EVENT DETAIL PAGE JAVASCRIPT
// Deep Space & Neon Glass - Premium Interactions
// ===================================

// Event data - In production, this would come from a backend/API
const eventsData = {
    1: {
        title: "Tech Innovation Summit 2026",
        category: "Technology",
        date: "March 15-17, 2026",
        location: "Silicon Valley, CA",
        capacity: "500 Attendees",
        price: "$299",
        description: "Join us for an incredible journey into the future of technology at the Tech Innovation Summit 2026. This three-day conference brings together visionaries, innovators, and industry leaders to explore cutting-edge advancements in AI, machine learning, blockchain, and emerging technologies.",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920",
        highlights: [
            "Keynote speeches from industry leaders and tech pioneers",
            "Interactive workshops and hands-on masterclasses",
            "Networking sessions with professionals and innovators",
            "Product demonstrations and technology exhibitions",
            "Panel discussions on emerging trends and future tech"
        ],
        schedule: [
            { time: "Day 1 - 9:00 AM", title: "Opening Ceremony & Keynote", description: "Welcome address and keynote speech on AI innovations" },
            { time: "Day 1 - 2:00 PM", title: "Workshop Sessions", description: "Hands-on workshops on various tech topics" },
            { time: "Day 2 - 10:00 AM", title: "Panel Discussions", description: "Expert panels on blockchain and Web3" },
            { time: "Day 2 - 4:00 PM", title: "Product Showcase", description: "Latest tech products and innovations" },
            { time: "Day 3 - 9:00 AM", title: "Networking Sessions", description: "Connect with industry professionals" }
        ]
    },
    2: {
        title: "Summer Beats Music Festival",
        category: "Music",
        date: "June 20-22, 2026",
        location: "Miami Beach, FL",
        capacity: "10,000 Attendees",
        price: "$199",
        description: "Experience three days of non-stop music featuring world-renowned DJs, live bands, and emerging artists in a stunning beachfront paradise. Summer Beats brings together the best in electronic, pop, and indie music.",
        image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1920",
        highlights: [
            "50+ international and local artists performing",
            "Multiple stages with diverse music genres",
            "Beach parties and sunset sessions",
            "VIP lounge areas and exclusive meet & greets",
            "Food trucks and artisan vendors"
        ],
        schedule: [
            { time: "Day 1 - 4:00 PM", title: "Festival Opening", description: "Gates open with DJ warm-up sets" },
            { time: "Day 1 - 8:00 PM", title: "Main Stage Headliners", description: "Top international acts perform" },
            { time: "Day 2 - 2:00 PM", title: "Beach Stage Sessions", description: "Acoustic and chill performances" },
            { time: "Day 2 - 10:00 PM", title: "Electronic Stage", description: "EDM and house music all night" },
            { time: "Day 3 - 6:00 PM", title: "Festival Finale", description: "Grand closing with fireworks" }
        ]
    },
    3: {
        title: "Gourmet Food & Wine Expo",
        category: "Culinary",
        date: "April 10-12, 2026",
        location: "New York, NY",
        capacity: "2,000 Attendees",
        price: "$349",
        description: "Savor exquisite cuisines from master chefs worldwide, paired with premium wines and culinary masterclasses. The ultimate experience for food enthusiasts and wine connoisseurs.",
        image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1920",
        highlights: [
            "Tastings from 100+ restaurants and wineries",
            "Cooking demonstrations by celebrity chefs",
            "Wine pairing masterclasses",
            "Artisan food marketplace",
            "Exclusive chef meet and greets"
        ],
        schedule: [
            { time: "Day 1 - 11:00 AM", title: "Grand Opening Tasting", description: "Welcome champagne and appetizers" },
            { time: "Day 1 - 3:00 PM", title: "Chef Demonstrations", description: "Live cooking shows and techniques" },
            { time: "Day 2 - 1:00 PM", title: "Wine Masterclass", description: "Expert-led wine tasting sessions" },
            { time: "Day 2 - 6:00 PM", title: "Gala Dinner", description: "Multi-course dinner by renowned chefs" },
            { time: "Day 3 - 10:00 AM", title: "Brunch & Closing", description: "Final tastings and farewell brunch" }
        ]
    },
    4: {
        title: "Contemporary Art Showcase",
        category: "Art",
        date: "May 5-8, 2026",
        location: "Paris, France",
        capacity: "1,500 Attendees",
        price: "$179",
        description: "Immerse yourself in stunning contemporary artworks from emerging and established artists across diverse mediums. Experience the intersection of traditional and digital art.",
        image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=1920",
        highlights: [
            "150+ contemporary artists featured",
            "Interactive digital art installations",
            "Artist talks and panel discussions",
            "Live art creation performances",
            "Exclusive art auction and sales"
        ],
        schedule: [
            { time: "Day 1 - 10:00 AM", title: "Exhibition Opening", description: "First viewing of all artworks" },
            { time: "Day 1 - 4:00 PM", title: "Artist Talks", description: "Meet the artists behind the works" },
            { time: "Day 2 - 2:00 PM", title: "Workshop Sessions", description: "Hands-on art creation workshops" },
            { time: "Day 3 - 11:00 AM", title: "Panel Discussion", description: "Future of contemporary art" },
            { time: "Day 4 - 3:00 PM", title: "Closing Auction", description: "Exclusive artwork auction event" }
        ]
    },
    5: {
        title: "Global Business Leaders Summit",
        category: "Business",
        date: "July 8-10, 2026",
        location: "Singapore",
        capacity: "1,000 Attendees",
        price: "$599",
        description: "Connect with industry titans, explore market trends, and discover strategies to elevate your business to new heights. The premier gathering for business leaders and entrepreneurs.",
        image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=1920",
        highlights: [
            "50+ keynote speakers and industry experts",
            "Strategic workshops and case studies",
            "One-on-one mentoring sessions",
            "Startup pitch competition",
            "Exclusive networking gala dinner"
        ],
        schedule: [
            { time: "Day 1 - 9:00 AM", title: "Summit Inauguration", description: "Welcome and opening keynote" },
            { time: "Day 1 - 2:00 PM", title: "Strategy Workshops", description: "Business growth strategies" },
            { time: "Day 2 - 10:00 AM", title: "Panel Discussions", description: "Market trends and insights" },
            { time: "Day 2 - 7:00 PM", title: "Networking Gala", description: "Premium networking dinner" },
            { time: "Day 3 - 9:00 AM", title: "Startup Pitch", description: "Competition and awards ceremony" }
        ]
    }
};

// Get event ID from URL
function getEventId() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id') || '1';
}

// Load event data
function loadEventData() {
    const eventId = getEventId();
    const event = eventsData[eventId];
    
    if (!event) {
        window.location.href = 'index.html';
        return;
    }
    
    // Update page title
    document.title = `${event.title} - EventHub`;
    
    // Update hero section
    document.getElementById('event-category').textContent = event.category;
    document.getElementById('event-title').textContent = event.title;
    document.getElementById('event-date').textContent = event.date;
    document.getElementById('event-location').textContent = event.location;
    
    // Update details section
    document.getElementById('event-full-description').textContent = event.description;
    
    // Update highlights
    const highlightsList = document.getElementById('event-highlights');
    highlightsList.innerHTML = event.highlights.map(highlight => 
        `<li>${highlight}</li>`
    ).join('');
    
    // Update schedule
    const scheduleTimeline = document.getElementById('event-schedule');
    scheduleTimeline.innerHTML = event.schedule.map(item => `
        <div class="schedule-item">
            <div class="schedule-time">${item.time}</div>
            <div class="schedule-content">
                <h4>${item.title}</h4>
                <p>${item.description}</p>
            </div>
        </div>
    `).join('');
    
    // Update sidebar
    document.getElementById('sidebar-date').textContent = event.date;
    document.getElementById('sidebar-location').textContent = event.location;
    document.getElementById('sidebar-capacity').textContent = event.capacity;
    document.getElementById('sidebar-price').textContent = event.price;
    
    // Initialize staggered animations after content loads
    initStaggeredAnimations();
}

// Staggered reveal animations for page elements
function initStaggeredAnimations() {
    // Animate cards with stagger
    const cards = document.querySelectorAll('.event-description-card, .event-highlights-card, .event-schedule-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 200 + (index * 150));
    });
    
    // Animate highlights list items
    const highlights = document.querySelectorAll('.highlights-list li');
    highlights.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, 600 + (index * 100));
    });
    
    // Animate schedule items
    const scheduleItems = document.querySelectorAll('.schedule-item');
    scheduleItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, 800 + (index * 100));
    });
    
    // Animate sidebar
    const sidebar = document.querySelector('.event-sidebar');
    if (sidebar) {
        sidebar.style.opacity = '0';
        sidebar.style.transform = 'translateX(30px)';
        
        setTimeout(() => {
            sidebar.style.transition = 'all 0.7s cubic-bezier(0.4, 0, 0.2, 1)';
            sidebar.style.opacity = '1';
            sidebar.style.transform = 'translateX(0)';
        }, 400);
    }
}

// Floating register button functionality
function initFloatingButton() {
    const floatingBtn = document.getElementById('floatingRegBtn');
    const registrationSection = document.getElementById('registration');
    
    if (floatingBtn && registrationSection) {
        floatingBtn.addEventListener('click', () => {
            registrationSection.scrollIntoView({ behavior: 'smooth' });
        });
        
        // Hide button when registration form is visible
        window.addEventListener('scroll', () => {
            const rect = registrationSection.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                floatingBtn.style.opacity = '0';
                floatingBtn.style.pointerEvents = 'none';
            } else {
                floatingBtn.style.opacity = '1';
                floatingBtn.style.pointerEvents = 'auto';
            }
        });
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadEventData();
    initFloatingButton();
});