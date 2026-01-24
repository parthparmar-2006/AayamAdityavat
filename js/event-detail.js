// ===================================
// EVENT DETAIL PAGE JAVASCRIPT
// Aayam - IMNU Business & Management Fest
// ===================================

// Event data for Aayam events
const eventsData = {
    1: {
        title: "Dalal Street",
        category: "Finance",
        tagline: "Fortes Fortuna Adiuvat",
        teamSize: 3,
        teamType: "team",
        description: "Enter the nerve-wracking trading arena! Here, the bulls run wild, bears take a strike and every move can make or break your portfolio.\n\nPresenting Dalal Street, a one-of-a-kind event that simulates the dynamic world of stock markets.\n\nParticipants step in as investors and brokers, making strategic decisions, managing portfolios, and navigating market fluctuations. Test your financial acumen and decision-making skills in the face of this high-octane competition.\n\nIn the end, only the team with the sharpest instincts, smartest investments and the highest net worth in their portfolio will rise victorious in this battleground.",
        image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1920",
        highlights: [
            "Participation will be done in teams",
            "Each group will receive an initial investment portfolio",
            "Trading will take place in multiple rounds",
            "Official news and updates will be shared by the organisers in each round"
        ],
        rules: [
            "Participation will be done in teams",
            "Each group will receive an initial investment portfolio",
            "Trading will take place in multiple rounds",
            "Official news and updates will be shared by the organisers in each round"
        ]
    },
    2: {
        title: "Boardroom Crisis",
        category: "Strategy",
        tagline: "Chanakya Called. He Approves.",
        teamSize: 1,
        teamType: "individual",
        description: "Ever wondered what it is like to have the fate of millions of dollars resting on your single decision? Boardroom Crisis will make you the epicentre of several such high stakes corporate decisions.\n\nSeated as the board members of a company allotted by the organisers, participants will face a series of relentless crises. Each crisis is capable of causing great harm to the company's reputation.\n\nChallenges presented may be ethical, operational, strategic or a threat to reputation. The concept won't reward panic and the victory here means more than just giving solutions. The solutions proposed must not just be bold and innovative but also logical, feasible and grounded in the real-world.",
        image: "https://images.unsplash.com/photo-1553028826-f4804a6dba3b?w=1920",
        highlights: [
            "Face high-stakes corporate decisions",
            "Handle ethical, operational, and strategic crises",
            "Solutions must be bold, innovative, and feasible",
            "Performance evaluated by the chairperson"
        ],
        rules: [
            "The company would be allotted by the organisers before the event",
            "Performance will be evaluated by the chairperson",
            "The boardroom will be executed within the time limits specified during the event",
            "The decision made by the panel will be final and binding"
        ]
    },
    3: {
        title: "Brewed Perspectives",
        category: "Debate",
        tagline: "Espresso Your Mind",
        teamSize: 1,
        teamType: "individual",
        description: "Love intellectual conversations over a cup of hot coffee? Brewed Perspective brings you just that but even more intellectually charged.\n\nA rigorous debate where participants exchange bold ideas while sipping a relaxing cup of coffee.\n\nParticipants will have discussion on pressing social issues, challenging dominant narratives and fresh view points. Sounds like your cup of coffee? Come be part of the conversation.\n\nThis event celebrates clarity of thought, bold ideas and courage to question. Participants whose views demonstrate the greatest depth, originality, and impact will be crowned winners.",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1920",
        highlights: [
            "Intellectually charged debates over coffee",
            "Discussions on pressing social issues",
            "Challenge dominant narratives with fresh viewpoints",
            "Celebrate clarity of thought and bold ideas"
        ],
        rules: [
            "The event is individual based participation",
            "Discussions will take place in a moderated debate format",
            "Evaluation will focus on originality of views, clarity of argument and critical thinking",
            "Respectful discourse is mandatory throughout the event",
            "Decisions made by judges shall be final and binding"
        ]
    },
    4: {
        title: "Paksh–Vipaksh",
        category: "Debate",
        tagline: "Duo-Debate Competition",
        teamSize: 2,
        teamType: "team",
        description: "Paksh–Vipaksh is a duo-debate competition that challenges participants to go beyond conventional argumentation by combining structured debating with strategic decision-making.\n\nThe event tests not only articulation and logical clarity, but also adaptability, teamwork, and the ability to think under pressure.\n\nThe competition unfolds through multiple progressive rounds, beginning with a traditional debate format that emphasizes clear arguments, effective rebuttals, and cohesive team coordination. As the event advances, participants are introduced to an innovative game-theory-based format inspired by \"Split & Steal\", where strategic reasoning, ethical judgment, and decision-making play a decisive role alongside communication skills.\n\nWhat sets Paksh–Vipaksh apart is its focus on both intellect and strategy, rewarding teams that can balance persuasion with rational choice.",
        image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=1920",
        highlights: [
            "Combines structured debating with strategic decision-making",
            "Tests articulation, logical clarity, and adaptability",
            "Features game-theory-based \"Split & Steal\" format",
            "Rewards both intellect and strategic thinking"
        ],
        rules: [
            "Each debate will consist of teams of two participants",
            "Teams must strictly argue their assigned stance, irrespective of personal opinion",
            "The competition will proceed through elimination-based rounds",
            "Evaluation will be based on argument quality, rebuttals, strategic reasoning, teamwork, and articulation",
            "Any form of personal attack, disrespectful language, or disruptive behaviour will result in disqualification",
            "The decision of the judges will be final and binding"
        ]
    },
    5: {
        title: "Battle of the Bids",
        category: "Sports",
        tagline: "Think. Bid. Triumph.",
        teamSize: 3,
        teamType: "team",
        description: "Aayam brings you the ultimate Cricket Auction experience called Battle of the Bids!\n\nParticipants kick-off the event with Round 1, cricket themed quiz where knowledge and quick thinking brings you the competitive edge to qualify for Round 2.\n\nAdvance to Round 2, and stakes rise. This is where strategy takes the centre. Bid smart, manage your budget wisely and assemble your dream squad in a thrilling, high-pressure auction that tests both instinct and planning.\n\nSounds exciting, right? Experience it in Aayam. In Battle of the Bids, every bid can change the game.",
        image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=1920",
        highlights: [
            "Two-round cricket auction experience",
            "Round 1: Cricket-themed quiz for screening",
            "Round 2: High-pressure auction to build your dream squad",
            "Test your knowledge, strategy, and bidding skills"
        ],
        rules: [
            "The event consists of two rounds, with round 1 being the screening round",
            "Only shortlisted teams from round 1 will qualify for round 2",
            "Participants are expected to adhere strictly to the instructions communicated by the organisers during the event",
            "Any form of misconduct or violation of event rules may result in disqualification",
            "The decisions of the organising committee regarding results shall be final and binding"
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
    document.title = `${event.title} - Aayam`;
    
    // Update hero section
    document.getElementById('event-category').textContent = event.category;
    document.getElementById('event-title').textContent = event.title;
    
    // Update tagline with icon
    const taglineEl = document.getElementById('event-tagline');
    taglineEl.querySelector('.tagline-text').textContent = event.tagline;
    
    // Update team size with appropriate icon
    const teamSizeEl = document.getElementById('event-team-size');
    const teamText = event.teamType === 'individual' ? 'Individual Participation' : `Team of ${event.teamSize}`;
    const teamIcon = event.teamType === 'individual' 
        ? `<svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4zm-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664h10z"/></svg>`
        : `<svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M7 14s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1H7zm4-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/><path fill-rule="evenodd" d="M5.216 14A2.238 2.238 0 0 1 5 13c0-1.355.68-2.75 1.936-3.72A6.325 6.325 0 0 0 5 9c-4 0-5 3-5 4s1 1 1 1h4.216z"/><path d="M4.5 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"/></svg>`;
    teamSizeEl.innerHTML = teamIcon + `<span class="team-text">${teamText}</span>`;
    
    // Update details section
    document.getElementById('event-full-description').innerHTML = event.description.replace(/\n\n/g, '</p><p>');
    
    // Update highlights
    const highlightsList = document.getElementById('event-highlights');
    highlightsList.innerHTML = event.highlights.map(highlight => 
        `<li>${highlight}</li>`
    ).join('');
    
    // Update schedule/rules section
    const scheduleTimeline = document.getElementById('event-schedule');
    const scheduleCard = document.querySelector('.event-schedule-card h2');
    if (scheduleCard) {
        scheduleCard.textContent = 'Rules & Regulations';
    }
    scheduleTimeline.innerHTML = event.rules.map((rule, index) => `
        <div class="schedule-item">
            <div class="schedule-time">Rule ${index + 1}</div>
            <div class="schedule-content">
                <p>${rule}</p>
            </div>
        </div>
    `).join('');
    
    // Update sidebar
    document.getElementById('sidebar-location').textContent = 'Nirma University, Ahmedabad';
    document.getElementById('sidebar-capacity').textContent = event.teamType === 'individual' ? 'Individual' : `Team of ${event.teamSize}`;
    document.getElementById('sidebar-price').textContent = 'Free';
    
    // Setup registration form based on team size
    setupRegistrationForm(event.teamSize, event.teamType);
    
    // Initialize staggered animations after content loads
    initStaggeredAnimations();
}

// Setup registration form based on team size
function setupRegistrationForm(teamSize, teamType) {
    const teamContainer = document.getElementById('team-registration-container');
    const teamSizeInfo = document.getElementById('team-size-info');
    const participant2Section = document.getElementById('participant-2-section');
    const participant3Section = document.getElementById('participant-3-section');
    const teamLeaderBadge = document.querySelector('.team-leader-badge');
    
    if (teamType === 'individual') {
        // Individual event - hide team sections
        if (teamContainer) teamContainer.style.display = 'none';
        if (participant2Section) participant2Section.style.display = 'none';
        if (participant3Section) participant3Section.style.display = 'none';
        if (teamLeaderBadge) teamLeaderBadge.style.display = 'none';
        
        // Update participant 1 heading
        const participant1Heading = document.querySelector('#participant-1-section .participant-heading');
        if (participant1Heading) {
            participant1Heading.innerHTML = 'Participant Details';
        }
    } else {
        // Team event
        if (teamContainer) teamContainer.style.display = 'block';
        if (teamSizeInfo) teamSizeInfo.textContent = `Team Registration (${teamSize} Members)`;
        
        if (teamSize >= 2 && participant2Section) {
            participant2Section.style.display = 'block';
            // Make fields required
            participant2Section.querySelectorAll('input, select').forEach(field => {
                if (field.name.includes('Name') || field.name.includes('Email') || field.name.includes('Phone') || field.name.includes('InstitutionType')) {
                    field.required = true;
                }
            });
        }
        
        if (teamSize >= 3 && participant3Section) {
            participant3Section.style.display = 'block';
            // Make fields required
            participant3Section.querySelectorAll('input, select').forEach(field => {
                if (field.name.includes('Name') || field.name.includes('Email') || field.name.includes('Phone') || field.name.includes('InstitutionType')) {
                    field.required = true;
                }
            });
        }
    }
    
    // Setup institution type handlers for all participants
    setupInstitutionTypeHandlers();
}

// Setup institution type change handlers
function setupInstitutionTypeHandlers() {
    for (let i = 1; i <= 3; i++) {
        const institutionTypeSelect = document.getElementById(`participant-${i}-institution-type`);
        const nirmaGroup = document.getElementById(`participant-${i}-nirma-group`);
        const externalGroup = document.getElementById(`participant-${i}-external-group`);
        const emailHint = document.getElementById(`participant-${i}-email-hint`);
        const emailInput = document.getElementById(`participant-${i}-email`);
        const nirmaSelect = document.getElementById(`participant-${i}-nirma-institute`);
        const externalInput = document.getElementById(`participant-${i}-external-institution`);
        
        if (institutionTypeSelect) {
            institutionTypeSelect.addEventListener('change', function() {
                if (this.value === 'nirma') {
                    if (nirmaGroup) nirmaGroup.style.display = 'block';
                    if (externalGroup) externalGroup.style.display = 'none';
                    if (emailHint) emailHint.style.display = 'block';
                    if (nirmaSelect) nirmaSelect.required = true;
                    if (externalInput) externalInput.required = false;
                    // Update email placeholder
                    if (emailInput) emailInput.placeholder = 'yourname@nirmauni.ac.in';
                } else if (this.value === 'external') {
                    if (nirmaGroup) nirmaGroup.style.display = 'none';
                    if (externalGroup) externalGroup.style.display = 'block';
                    if (emailHint) emailHint.style.display = 'none';
                    if (nirmaSelect) nirmaSelect.required = false;
                    if (externalInput) externalInput.required = true;
                    // Update email placeholder
                    if (emailInput) emailInput.placeholder = 'email@example.com';
                } else {
                    if (nirmaGroup) nirmaGroup.style.display = 'none';
                    if (externalGroup) externalGroup.style.display = 'none';
                    if (emailHint) emailHint.style.display = 'none';
                    if (nirmaSelect) nirmaSelect.required = false;
                    if (externalInput) externalInput.required = false;
                }
            });
        }
    }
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