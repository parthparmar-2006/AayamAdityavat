// ===================================
// ADMIN PANEL JAVASCRIPT
// ===================================

let currentUser = null;
let allRegistrations = [];
let allMessages = [];
let filteredRegistrations = [];
let filteredMessages = [];

const ITEMS_PER_PAGE = 20;
let currentRegPage = 1;
let currentMsgPage = 1;

// ===================================
// AUTHENTICATION
// ===================================

// Check authentication status
async function checkAuth() {
    const result = await getCurrentSession();
    
    if (result.success && result.session) {
        // User is authenticated - allow access
        currentUser = result.session.user;
        showDashboard();
    } else {
        showLoginScreen();
    }
}

function showLoginScreen() {
    document.getElementById('loginScreen').style.display = 'flex';
    document.getElementById('adminDashboard').style.display = 'none';
}

function showDashboard() {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('adminDashboard').style.display = 'block';
    loadDashboardData();
}

// Handle login form
document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('adminEmail').value;
    const password = document.getElementById('adminPassword').value;
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.textContent;
    
    // Show loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
        <svg class="spinner" width="20" height="20" viewBox="0 0 50 50">
            <circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" stroke-width="5" stroke-dasharray="31.4 31.4" transform="rotate(-90 25 25)">
                <animateTransform attributeName="transform" type="rotate" from="0 25 25" to="360 25 25" dur="1s" repeatCount="indefinite"/>
            </circle>
        </svg>
        Signing in...
    `;
    
    try {
        const result = await signInAdmin(email, password);
        
        if (result.success) {
            currentUser = result.data.user;
            showDashboard();
            showNotification('Welcome back, admin!', 'success');
        } else {
            showNotification(result.error || 'Invalid credentials', 'error');
        }
    } catch (error) {
        showNotification('Login failed. Please try again.', 'error');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
    }
});

// Handle logout
document.getElementById('logoutBtn')?.addEventListener('click', async () => {
    const result = await signOutAdmin();
    
    if (result.success) {
        currentUser = null;
        showLoginScreen();
        showNotification('Logged out successfully', 'success');
    } else {
        showNotification('Logout failed', 'error');
    }
});

// Listen to auth state changes
if (typeof onAuthStateChange !== 'undefined') {
    onAuthStateChange((event, session) => {
        if (event === 'SIGNED_OUT') {
            currentUser = null;
            showLoginScreen();
        } else if (event === 'SIGNED_IN' && session) {
            currentUser = session.user;
            showDashboard();
        } else if (event === 'TOKEN_REFRESHED') {
            console.log('Session refreshed');
        }
    });
}

// ===================================
// DATA LOADING
// ===================================

async function loadDashboardData() {
    await Promise.all([
        loadRegistrations(),
        loadMessages(),
        loadEventOptions()
    ]);
    
    updateStats();
}

async function loadRegistrations() {
    const result = await fetchRegistrations();
    
    if (result.success) {
        allRegistrations = result.data;
        filteredRegistrations = [...allRegistrations];
        renderRegistrationsTable();
    } else {
        console.error('Failed to load registrations:', result.error);
    }
}

async function loadMessages() {
    const result = await fetchContactMessages();
    
    if (result.success) {
        allMessages = result.data;
        filteredMessages = [...allMessages];
        renderMessagesGrid();
    } else {
        console.error('Failed to load messages:', result.error);
    }
}

async function loadEventOptions() {
    const select = document.getElementById('filterEvent');
    if (!select) return;
    
    // Predefined events list (same as in event-detail.js)
    const predefinedEvents = {
        1: "Dalal Street",
        2: "Boardroom Crisis",
        3: "Brewed Perspectives",
        4: "Paksh–Vipaksh",
        5: "Battle of the Bids"
    };
    
    // Clear existing options except the first one (All Events)
    while (select.options.length > 1) {
        select.remove(1);
    }
    
    // Combine predefined events with any events from registrations
    const allEvents = { ...predefinedEvents };
    
    allRegistrations.forEach(reg => {
        if (!allEvents[reg.event_id]) {
            allEvents[reg.event_id] = reg.event_name;
        }
    });
    
    // Sort by event ID and add options
    Object.entries(allEvents)
        .sort((a, b) => Number(a[0]) - Number(b[0]))
        .forEach(([id, title]) => {
            const option = document.createElement('option');
            option.value = id;
            option.textContent = title;
            select.appendChild(option);
        });
}

function updateStats() {
    document.getElementById('totalRegistrations').textContent = allRegistrations.length;
    document.getElementById('totalMessages').textContent = allMessages.length;
    
    // Count unique events
    const uniqueEvents = new Set(allRegistrations.map(r => r.event_id));
    document.getElementById('totalEvents').textContent = uniqueEvents.size;
}

// ===================================
// REGISTRATIONS TABLE
// ===================================

function renderRegistrationsTable() {
    const tbody = document.getElementById('registrationsTableBody');
    
    if (filteredRegistrations.length === 0) {
        tbody.innerHTML = `
            <tr class="empty-state">
                <td colspan="8">
                    <div class="empty-message">
                        <svg width="64" height="64" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm.93-9.412-1 4.705c-.07.34.029.533.304.533.194 0 .487-.07.686-.246l-.088.416c-.287.346-.92.598-1.465.598-.703 0-1.002-.422-.808-1.319l.738-3.468c.064-.293.006-.399-.287-.47l-.451-.081.082-.381 2.29-.287zM8 5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/>
                        </svg>
                        <p>No registrations found</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }
    
    // Pagination
    const start = (currentRegPage - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    const pageData = filteredRegistrations.slice(start, end);
    
    tbody.innerHTML = pageData.map(reg => {
        const regId = typeof reg.id === 'string' ? reg.id.substring(0, 8) : reg.id;
        const institution = reg.participant1_institution_type === 'nirma' 
            ? reg.participant1_nirma_institute 
            : reg.participant1_external_institution;
        return `
        <tr>
            <td title="${reg.id}">#${regId}</td>
            <td>${escapeHtml(reg.participant1_name)}</td>
            <td>${escapeHtml(reg.participant1_email)}</td>
            <td>${escapeHtml(reg.participant1_phone || 'N/A')}</td>
            <td><span class="event-badge">${escapeHtml(reg.event_name)}</span></td>
            <td>${escapeHtml(institution || 'N/A')}</td>
            <td>${formatDate(reg.created_at)}</td>
            <td>
                <button class="btn-icon" onclick="viewRegistration('${reg.id}')" title="View Details">
                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"/>
                        <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"/>
                    </svg>
                </button>
                <button class="btn-icon btn-delete" onclick="confirmDeleteRegistration('${reg.id}')" title="Delete">
                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/>
                        <path fill-rule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"/>
                    </svg>
                </button>
            </td>
        </tr>
    `}).join('');
    
    renderPagination('registrations', filteredRegistrations.length);
}

// ===================================
// MESSAGES GRID
// ===================================

function renderMessagesGrid() {
    const grid = document.getElementById('messagesGrid');
    
    if (filteredMessages.length === 0) {
        grid.innerHTML = `
            <div class="empty-message">
                <svg width="64" height="64" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm.93-9.412-1 4.705c-.07.34.029.533.304.533.194 0 .487-.07.686-.246l-.088.416c-.287.346-.92.598-1.465.598-.703 0-1.002-.422-.808-1.319l.738-3.468c.064-.293.006-.399-.287-.47l-.451-.081.082-.381 2.29-.287zM8 5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/>
                </svg>
                <p>No messages found</p>
            </div>
        `;
        return;
    }
    
    // Pagination
    const start = (currentMsgPage - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    const pageData = filteredMessages.slice(start, end);
    
    grid.innerHTML = pageData.map(msg => `
        <div class="message-card">
            <div class="message-header">
                <div>
                    <h4>${escapeHtml(msg.name)}</h4>
                    <p class="message-email">${escapeHtml(msg.email)}</p>
                </div>
                <span class="message-date">${formatDate(msg.submitted_at)}</span>
            </div>
            <div class="message-subject">
                <strong>Subject:</strong> ${escapeHtml(msg.subject)}
            </div>
            <div class="message-body">
                ${escapeHtml(msg.message)}
            </div>
        </div>
    `).join('');
    
    renderPagination('messages', filteredMessages.length);
}

// ===================================
// FILTERING & SEARCH
// ===================================

document.getElementById('searchRegistrations')?.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    applyRegistrationFilters({ searchTerm: term });
});

document.getElementById('filterEvent')?.addEventListener('change', (e) => {
    applyRegistrationFilters({ eventId: e.target.value });
});

document.getElementById('filterStartDate')?.addEventListener('change', (e) => {
    applyRegistrationFilters({ startDate: e.target.value });
});

document.getElementById('filterEndDate')?.addEventListener('change', (e) => {
    applyRegistrationFilters({ endDate: e.target.value });
});

document.getElementById('clearFilters')?.addEventListener('click', () => {
    document.getElementById('searchRegistrations').value = '';
    document.getElementById('filterEvent').value = '';
    document.getElementById('filterStartDate').value = '';
    document.getElementById('filterEndDate').value = '';
    filteredRegistrations = [...allRegistrations];
    currentRegPage = 1;
    renderRegistrationsTable();
});

document.getElementById('searchMessages')?.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    
    filteredMessages = allMessages.filter(msg => 
        msg.name.toLowerCase().includes(term) ||
        msg.email.toLowerCase().includes(term) ||
        msg.subject.toLowerCase().includes(term) ||
        msg.message.toLowerCase().includes(term)
    );
    
    currentMsgPage = 1;
    renderMessagesGrid();
});

document.getElementById('clearMessageFilters')?.addEventListener('click', () => {
    document.getElementById('searchMessages').value = '';
    filteredMessages = [...allMessages];
    currentMsgPage = 1;
    renderMessagesGrid();
});

function applyRegistrationFilters(newFilters = {}) {
    const searchTerm = newFilters.searchTerm !== undefined ? 
        newFilters.searchTerm : 
        document.getElementById('searchRegistrations').value.toLowerCase();
    
    const eventId = newFilters.eventId !== undefined ? 
        newFilters.eventId : 
        document.getElementById('filterEvent').value;
    
    const startDate = newFilters.startDate !== undefined ? 
        newFilters.startDate : 
        document.getElementById('filterStartDate').value;
    
    const endDate = newFilters.endDate !== undefined ? 
        newFilters.endDate : 
        document.getElementById('filterEndDate').value;
    
    filteredRegistrations = allRegistrations.filter(reg => {
        // Search term filter
        const matchesSearch = !searchTerm || 
            reg.participant1_name.toLowerCase().includes(searchTerm) ||
            reg.participant1_email.toLowerCase().includes(searchTerm) ||
            (reg.participant2_name && reg.participant2_name.toLowerCase().includes(searchTerm)) ||
            (reg.participant2_email && reg.participant2_email.toLowerCase().includes(searchTerm));
        
        // Event filter
        const matchesEvent = !eventId || reg.event_id == eventId;
        
        // Date range filter
        const regDate = new Date(reg.created_at);
        const matchesStartDate = !startDate || regDate >= new Date(startDate);
        const matchesEndDate = !endDate || regDate <= new Date(endDate);
        
        return matchesSearch && matchesEvent && matchesStartDate && matchesEndDate;
    });
    
    currentRegPage = 1;
    renderRegistrationsTable();
}

// ===================================
// PAGINATION
// ===================================

function renderPagination(type, totalItems) {
    const paginationId = type === 'registrations' ? 'registrationsPagination' : 'messagesPagination';
    const pagination = document.getElementById(paginationId);
    const currentPage = type === 'registrations' ? currentRegPage : currentMsgPage;
    const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }
    
    let html = '';
    
    // Previous button
    html += `<button class="page-btn" ${currentPage === 1 ? 'disabled' : ''} onclick="changePage('${type}', ${currentPage - 1})">Previous</button>`;
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 2 && i <= currentPage + 2)) {
            html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="changePage('${type}', ${i})">${i}</button>`;
        } else if (i === currentPage - 3 || i === currentPage + 3) {
            html += `<span class="page-dots">...</span>`;
        }
    }
    
    // Next button
    html += `<button class="page-btn" ${currentPage === totalPages ? 'disabled' : ''} onclick="changePage('${type}', ${currentPage + 1})">Next</button>`;
    
    pagination.innerHTML = html;
}

function changePage(type, page) {
    if (type === 'registrations') {
        currentRegPage = page;
        renderRegistrationsTable();
    } else {
        currentMsgPage = page;
        renderMessagesGrid();
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===================================
// TABS
// ===================================

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.dataset.tab;
        
        // Update active tab button
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Update active tab content
        document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
        document.getElementById(`${tabName}Tab`).classList.add('active');
    });
});

// ===================================
// MODAL & DETAILS
// ===================================

function viewRegistration(id) {
    const registration = allRegistrations.find(r => r.id === id);
    if (!registration) return;
    
    const modal = document.getElementById('registrationModal');
    const details = document.getElementById('registrationDetails');
    
    const regId = typeof registration.id === 'string' ? registration.id.substring(0, 8) : registration.id;
    
    // Build participant sections
    let participantsHtml = '';
    
    // Participant 1
    const p1Institution = registration.participant1_institution_type === 'nirma' 
        ? registration.participant1_nirma_institute 
        : registration.participant1_external_institution;
    participantsHtml += `
        <div class="participant-details">
            <h4>Participant 1 (Team Leader)</h4>
            <div class="detail-grid">
                <div class="detail-item">
                    <label>Name</label>
                    <p>${escapeHtml(registration.participant1_name)}</p>
                </div>
                <div class="detail-item">
                    <label>Email</label>
                    <p>${escapeHtml(registration.participant1_email)}</p>
                </div>
                <div class="detail-item">
                    <label>Phone</label>
                    <p>${escapeHtml(registration.participant1_phone || 'N/A')}</p>
                </div>
                <div class="detail-item">
                    <label>Institution Type</label>
                    <p>${registration.participant1_institution_type === 'nirma' ? 'Nirma University' : 'External'}</p>
                </div>
                <div class="detail-item">
                    <label>Institution</label>
                    <p>${escapeHtml(p1Institution || 'N/A')}</p>
                </div>
            </div>
        </div>
    `;
    
    // Participant 2 (if exists)
    if (registration.participant2_name) {
        const p2Institution = registration.participant2_institution_type === 'nirma' 
            ? registration.participant2_nirma_institute 
            : registration.participant2_external_institution;
        participantsHtml += `
            <div class="participant-details">
                <h4>Participant 2</h4>
                <div class="detail-grid">
                    <div class="detail-item">
                        <label>Name</label>
                        <p>${escapeHtml(registration.participant2_name)}</p>
                    </div>
                    <div class="detail-item">
                        <label>Email</label>
                        <p>${escapeHtml(registration.participant2_email)}</p>
                    </div>
                    <div class="detail-item">
                        <label>Phone</label>
                        <p>${escapeHtml(registration.participant2_phone || 'N/A')}</p>
                    </div>
                    <div class="detail-item">
                        <label>Institution Type</label>
                        <p>${registration.participant2_institution_type === 'nirma' ? 'Nirma University' : 'External'}</p>
                    </div>
                    <div class="detail-item">
                        <label>Institution</label>
                        <p>${escapeHtml(p2Institution || 'N/A')}</p>
                    </div>
                </div>
            </div>
        `;
    }
    
    // Participant 3 (if exists)
    if (registration.participant3_name) {
        const p3Institution = registration.participant3_institution_type === 'nirma' 
            ? registration.participant3_nirma_institute 
            : registration.participant3_external_institution;
        participantsHtml += `
            <div class="participant-details">
                <h4>Participant 3</h4>
                <div class="detail-grid">
                    <div class="detail-item">
                        <label>Name</label>
                        <p>${escapeHtml(registration.participant3_name)}</p>
                    </div>
                    <div class="detail-item">
                        <label>Email</label>
                        <p>${escapeHtml(registration.participant3_email)}</p>
                    </div>
                    <div class="detail-item">
                        <label>Phone</label>
                        <p>${escapeHtml(registration.participant3_phone || 'N/A')}</p>
                    </div>
                    <div class="detail-item">
                        <label>Institution Type</label>
                        <p>${registration.participant3_institution_type === 'nirma' ? 'Nirma University' : 'External'}</p>
                    </div>
                    <div class="detail-item">
                        <label>Institution</label>
                        <p>${escapeHtml(p3Institution || 'N/A')}</p>
                    </div>
                </div>
            </div>
        `;
    }
    
    details.innerHTML = `
        <div class="detail-grid">
            <div class="detail-item">
                <label>Registration ID</label>
                <p title="${registration.id}">#${regId}</p>
            </div>
            <div class="detail-item">
                <label>Event</label>
                <p>${escapeHtml(registration.event_name)}</p>
            </div>
            <div class="detail-item">
                <label>Team Type</label>
                <p>${registration.team_type === 'individual' ? 'Individual' : `Team of ${registration.team_size}`}</p>
            </div>
            <div class="detail-item">
                <label>Registration Date</label>
                <p>${formatDate(registration.created_at)}</p>
            </div>
        </div>
        <hr style="margin: 1rem 0; border-color: var(--border-light);">
        ${participantsHtml}
    `;
    
    document.getElementById('deleteRegistrationBtn').onclick = () => confirmDeleteRegistration(id);
    
    modal.style.display = 'flex';
}

function closeModal() {
    document.getElementById('registrationModal').style.display = 'none';
}

document.querySelector('.modal-close')?.addEventListener('click', closeModal);

window.addEventListener('click', (e) => {
    const modal = document.getElementById('registrationModal');
    if (e.target === modal) {
        closeModal();
    }
});

async function confirmDeleteRegistration(id) {
    if (!confirm('Are you sure you want to delete this registration? This action cannot be undone.')) {
        return;
    }
    
    const result = await deleteRegistration(id);
    
    if (result.success) {
        closeModal();
        await loadRegistrations();
        updateStats();
        alert('Registration deleted successfully');
    } else {
        alert('Failed to delete registration: ' + result.error);
    }
}

// ===================================
// EXPORT FUNCTIONS
// ===================================

document.getElementById('exportRegistrations')?.addEventListener('click', () => {
    exportToCSV(filteredRegistrations, 'registrations', [
        { key: 'id', label: 'ID' },
        { key: 'event_name', label: 'Event' },
        { key: 'team_type', label: 'Team Type' },
        { key: 'team_size', label: 'Team Size' },
        { key: 'participant1_name', label: 'P1 Name' },
        { key: 'participant1_email', label: 'P1 Email' },
        { key: 'participant1_phone', label: 'P1 Phone' },
        { key: 'participant1_institution_type', label: 'P1 Institution Type' },
        { key: 'participant1_nirma_institute', label: 'P1 Nirma Institute' },
        { key: 'participant1_external_institution', label: 'P1 External Institution' },
        { key: 'participant2_name', label: 'P2 Name' },
        { key: 'participant2_email', label: 'P2 Email' },
        { key: 'participant2_phone', label: 'P2 Phone' },
        { key: 'participant2_institution_type', label: 'P2 Institution Type' },
        { key: 'participant2_nirma_institute', label: 'P2 Nirma Institute' },
        { key: 'participant2_external_institution', label: 'P2 External Institution' },
        { key: 'participant3_name', label: 'P3 Name' },
        { key: 'participant3_email', label: 'P3 Email' },
        { key: 'participant3_phone', label: 'P3 Phone' },
        { key: 'participant3_institution_type', label: 'P3 Institution Type' },
        { key: 'participant3_nirma_institute', label: 'P3 Nirma Institute' },
        { key: 'participant3_external_institution', label: 'P3 External Institution' },
        { key: 'created_at', label: 'Registration Date' }
    ]);
});

document.getElementById('exportMessages')?.addEventListener('click', () => {
    exportToCSV(filteredMessages, 'messages', [
        { key: 'id', label: 'ID' },
        { key: 'name', label: 'Name' },
        { key: 'email', label: 'Email' },
        { key: 'subject', label: 'Subject' },
        { key: 'message', label: 'Message' },
        { key: 'submitted_at', label: 'Submitted At' }
    ]);
});

function exportToCSV(data, filename, columns) {
    // Create CSV header
    const headers = columns.map(col => col.label).join(',');
    
    // Create CSV rows
    const rows = data.map(item => {
        return columns.map(col => {
            const value = item[col.key] || '';
            // Escape commas and quotes
            return `"${String(value).replace(/"/g, '""')}"`;
        }).join(',');
    });
    
    // Combine header and rows
    const csv = [headers, ...rows].join('\n');
    
    // Create download link
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
}

// ===================================
// UTILITY FUNCTIONS
// ===================================

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existing = document.querySelector('.admin-notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = `admin-notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                ${type === 'success' ? '<path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"/>' : 
                type === 'error' ? '<path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM5.354 4.646a.5.5 0 1 0-.708.708L7.293 8l-2.647 2.646a.5.5 0 0 0 .708.708L8 8.707l2.646 2.647a.5.5 0 0 0 .708-.708L8.707 8l2.647-2.646a.5.5 0 0 0-.708-.708L8 7.293 5.354 4.646z"/>' :
                '<path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm.93-9.412-1 4.705c-.07.34.029.533.304.533.194 0 .487-.07.686-.246l-.088.416c-.287.346-.92.598-1.465.598-.703 0-1.002-.422-.808-1.319l.738-3.468c.064-.293.006-.399-.287-.47l-.451-.081.082-.381 2.29-.287zM8 5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/>'}
            </svg>
            <span>${escapeHtml(message)}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"/>
            </svg>
        </button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// ===================================
// INITIALIZE
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    // Wait for Supabase to initialize using the proper method
    if (typeof waitForSupabase !== 'undefined') {
        waitForSupabase().then(() => {
            checkAuth();
        });
    } else {
        // Fallback if waitForSupabase isn't available
        setTimeout(() => {
            checkAuth();
        }, 500);
    }
});
