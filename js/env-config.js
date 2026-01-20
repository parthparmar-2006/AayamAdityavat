// ===================================
// ENVIRONMENT CONFIGURATION
// ===================================
// This file loads configuration from environment variables
// For production, these values should be injected during build process
// For development, they are loaded from config.js

const ENV_CONFIG = {
    // These will be replaced during build/deployment
    // For local development without a build process, edit config.js
    SUPABASE_URL: window.SUPABASE_URL || '',
    SUPABASE_ANON_KEY: window.SUPABASE_ANON_KEY || ''
};

// Validate configuration
function validateConfig() {
    const missing = [];
    if (!ENV_CONFIG.SUPABASE_URL) missing.push('SUPABASE_URL');
    if (!ENV_CONFIG.SUPABASE_ANON_KEY) missing.push('SUPABASE_ANON_KEY');
    
    if (missing.length > 0) {
        console.warn(`Missing environment variables: ${missing.join(', ')}`);
        console.warn('Please ensure config.js is loaded before this file, or set window.SUPABASE_URL and window.SUPABASE_ANON_KEY');
        return false;
    }
    return true;
}

// Export configuration
window.ENV_CONFIG = ENV_CONFIG;
window.validateEnvConfig = validateConfig;
