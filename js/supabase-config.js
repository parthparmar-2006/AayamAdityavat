// ===================================
// SUPABASE CONFIGURATION
// ===================================
// Configuration is loaded from config.js (which reads from .env in production builds)
// SECURITY: API keys are stored in .env file (not committed to git)
// See .env.example for the required environment variables

// Get configuration from environment config
const SUPABASE_URL = window.SUPABASE_URL || '';
const SUPABASE_ANON_KEY = window.SUPABASE_ANON_KEY || '';

// Initialize Supabase client - use different name to avoid conflict with CDN
let supabaseClient = null;
let supabaseReady = false;

// Load Supabase client
function initSupabase() {
    if (supabaseClient) {
        return true; // Already initialized
    }
    
    // Validate configuration
    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
        console.error('Supabase configuration missing. Please ensure config.js is loaded before supabase-config.js');
        return false;
    }
    
    if (typeof window.supabase !== 'undefined') {
        supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        supabaseReady = true;
        console.log('Supabase initialized successfully');
        // Dispatch event to notify other scripts
        window.dispatchEvent(new Event('supabaseReady'));
        return true;
    } else {
        console.error('Supabase library not loaded. Please include the CDN script.');
        return false;
    }
}

// Wait for Supabase to be ready
function waitForSupabase() {
    return new Promise((resolve) => {
        if (supabaseReady && supabaseClient) {
            resolve(true);
        } else {
            window.addEventListener('supabaseReady', () => resolve(true), { once: true });
            // Try to initialize if not already
            initSupabase();
        }
    });
}

// ===================================
// DATABASE OPERATIONS
// ===================================

// Save event registration to Supabase
async function saveRegistration(registrationData) {
    try {
        await waitForSupabase();
        if (!supabaseClient) throw new Error('Supabase not initialized');
        
        // Check if email already registered for this event
        const { data: existingReg, error: checkError } = await supabaseClient
            .from('event_registrations')
            .select('id')
            .eq('event_id', registrationData.eventId)
            .eq('email', registrationData.email)
            .single();

        if (existingReg) {
            throw new Error('This email is already registered for this event.');
        }

        // Insert new registration
        const { data, error } = await supabaseClient
            .from('event_registrations')
            .insert([{
                event_id: registrationData.eventId,
                event_title: registrationData.eventTitle,
                full_name: registrationData.fullName,
                email: registrationData.email,
                phone: registrationData.phone,
                company: registrationData.company,
                address: registrationData.address,
                dietary_restrictions: registrationData.dietary,
                comments: registrationData.comments,
                registration_date: new Date().toISOString()
            }])
            .select();

        if (error) throw error;

        console.log('Registration saved successfully:', data);
        return { success: true, data };

    } catch (error) {
        console.error('Error saving registration:', error);
        return { success: false, error: error.message };
    }
}

// Save contact form submission
async function saveContactMessage(contactData) {
    try {
        await waitForSupabase();
        if (!supabaseClient) throw new Error('Supabase not initialized');
        
        const { data, error } = await supabaseClient
            .from('contact_messages')
            .insert([{
                name: contactData.name,
                email: contactData.email,
                subject: contactData.subject,
                message: contactData.message,
                submitted_at: new Date().toISOString()
            }])
            .select();

        if (error) throw error;

        console.log('Contact message saved successfully:', data);
        return { success: true, data };

    } catch (error) {
        console.error('Error saving contact message:', error);
        return { success: false, error: error.message };
    }
}

// ===================================
// ADMIN PANEL OPERATIONS
// ===================================

// Fetch all registrations with optional filters
async function fetchRegistrations(filters = {}) {
    try {
        await waitForSupabase();
        if (!supabaseClient) throw new Error('Supabase not initialized');
        
        let query = supabaseClient
            .from('event_registrations')
            .select('*')
            .order('registration_date', { ascending: false });

        // Apply filters
        if (filters.eventId) {
            query = query.eq('event_id', filters.eventId);
        }
        if (filters.searchTerm) {
            query = query.or(`full_name.ilike.%${filters.searchTerm}%,email.ilike.%${filters.searchTerm}%,company.ilike.%${filters.searchTerm}%`);
        }
        if (filters.startDate) {
            query = query.gte('registration_date', filters.startDate);
        }
        if (filters.endDate) {
            query = query.lte('registration_date', filters.endDate);
        }

        const { data, error } = await query;

        if (error) throw error;

        return { success: true, data };

    } catch (error) {
        console.error('Error fetching registrations:', error);
        return { success: false, error: error.message };
    }
}

// Fetch contact messages
async function fetchContactMessages(filters = {}) {
    try {
        await waitForSupabase();
        if (!supabaseClient) throw new Error('Supabase not initialized');
        
        let query = supabaseClient
            .from('contact_messages')
            .select('*')
            .order('submitted_at', { ascending: false });

        if (filters.searchTerm) {
            query = query.or(`name.ilike.%${filters.searchTerm}%,email.ilike.%${filters.searchTerm}%,subject.ilike.%${filters.searchTerm}%`);
        }

        const { data, error } = await query;

        if (error) throw error;

        return { success: true, data };

    } catch (error) {
        console.error('Error fetching contact messages:', error);
        return { success: false, error: error.message };
    }
}

// Get registration statistics
async function getRegistrationStats() {
    try {
        await waitForSupabase();
        if (!supabaseClient) throw new Error('Supabase not initialized');
        
        const { data, error } = await supabaseClient
            .from('event_registrations')
            .select('event_id, event_title');

        if (error) throw error;

        // Count registrations per event
        const stats = data.reduce((acc, reg) => {
            if (!acc[reg.event_id]) {
                acc[reg.event_id] = {
                    eventId: reg.event_id,
                    eventTitle: reg.event_title,
                    count: 0
                };
            }
            acc[reg.event_id].count++;
            return acc;
        }, {});

        return { success: true, data: Object.values(stats) };

    } catch (error) {
        console.error('Error fetching stats:', error);
        return { success: false, error: error.message };
    }
}

// Delete registration
async function deleteRegistration(id) {
    try {
        await waitForSupabase();
        if (!supabaseClient) throw new Error('Supabase not initialized');
        
        const { error } = await supabaseClient
            .from('event_registrations')
            .delete()
            .eq('id', id);

        if (error) throw error;

        return { success: true };

    } catch (error) {
        console.error('Error deleting registration:', error);
        return { success: false, error: error.message };
    }
}

// ===================================
// AUTHENTICATION FUNCTIONS
// ===================================

// Sign up new admin user (for initial setup)
async function signUpAdmin(email, password) {
    try {
        await waitForSupabase();
        if (!supabaseClient) throw new Error('Supabase not initialized');
        
        const { data, error } = await supabaseClient.auth.signUp({
            email: email,
            password: password,
            options: {
                data: {
                    role: 'admin'
                }
            }
        });

        if (error) throw error;

        console.log('Admin user created successfully:', data);
        return { success: true, data };

    } catch (error) {
        console.error('Error creating admin user:', error);
        return { success: false, error: error.message };
    }
}

// Sign in admin user
async function signInAdmin(email, password) {
    try {
        await waitForSupabase();
        if (!supabaseClient) throw new Error('Supabase not initialized');
        
        const { data, error } = await supabaseClient.auth.signInWithPassword({
            email: email,
            password: password
        });

        if (error) throw error;

        console.log('Admin signed in successfully:', data);
        return { success: true, data };

    } catch (error) {
        console.error('Error signing in:', error);
        return { success: false, error: error.message };
    }
}

// Sign out admin user
async function signOutAdmin() {
    try {
        await waitForSupabase();
        if (!supabaseClient) throw new Error('Supabase not initialized');
        
        const { error } = await supabaseClient.auth.signOut();
        if (error) throw error;

        console.log('Admin signed out successfully');
        return { success: true };

    } catch (error) {
        console.error('Error signing out:', error);
        return { success: false, error: error.message };
    }
}

// Get current session
async function getCurrentSession() {
    try {
        await waitForSupabase();
        if (!supabaseClient) throw new Error('Supabase not initialized');
        
        const { data: { session }, error } = await supabaseClient.auth.getSession();
        if (error) throw error;

        return { success: true, session };

    } catch (error) {
        console.error('Error getting session:', error);
        return { success: false, error: error.message };
    }
}

// Get current user
async function getCurrentUser() {
    try {
        await waitForSupabase();
        if (!supabaseClient) throw new Error('Supabase not initialized');
        
        const { data: { user }, error } = await supabaseClient.auth.getUser();
        if (error) throw error;

        return { success: true, user };

    } catch (error) {
        console.error('Error getting user:', error);
        return { success: false, error: error.message };
    }
}

// Listen to auth state changes
function onAuthStateChange(callback) {
    if (!supabaseClient) {
        // Wait for supabase to be ready, then set up listener
        window.addEventListener('supabaseReady', () => {
            supabaseClient.auth.onAuthStateChange((event, session) => {
                callback(event, session);
            });
        }, { once: true });
        return null;
    }
    return supabaseClient.auth.onAuthStateChange((event, session) => {
        callback(event, session);
    });
}

// Initialize Supabase immediately when script loads
if (typeof window !== 'undefined') {
    // Try to initialize immediately if library is already loaded
    if (typeof window.supabase !== 'undefined') {
        initSupabase();
    } else {
        // Otherwise wait for DOMContentLoaded
        window.addEventListener('DOMContentLoaded', initSupabase);
    }
    
    // Make functions globally accessible
    window.waitForSupabase = waitForSupabase;
    window.saveRegistration = saveRegistration;
    window.saveContactMessage = saveContactMessage;
    window.fetchRegistrations = fetchRegistrations;
    window.fetchContactMessages = fetchContactMessages;
    window.getRegistrationStats = getRegistrationStats;
    window.deleteRegistration = deleteRegistration;
    window.signUpAdmin = signUpAdmin;
    window.signInAdmin = signInAdmin;
    window.signOutAdmin = signOutAdmin;
    window.getCurrentSession = getCurrentSession;
    window.getCurrentUser = getCurrentUser;
    window.onAuthStateChange = onAuthStateChange;
}
