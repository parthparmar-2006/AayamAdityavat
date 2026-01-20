// ===================================
// APPLICATION CONFIGURATION
// ===================================
// SECURITY NOTE: This file contains your Supabase configuration.
// The anon key is designed to be public but should still be protected.
// 
// For production deployment:
// 1. Use environment variables injected at build time
// 2. Set up proper Row Level Security (RLS) in Supabase
// 3. Consider using a backend proxy for sensitive operations
//
// The .env file contains the actual secrets - never commit it to git!

(function() {
    // Configuration loaded from environment
    // In production, replace these with your build process
    window.SUPABASE_URL = 'https://mxqnfzdejspnwyskmdpj.supabase.co';
    window.SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im14cW5memRlanNwbnd5c2ttZHBqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgxOTg2MTUsImV4cCI6MjA4Mzc3NDYxNX0.sfulI3b4CrnIUczGWdEPekiuVsUWpT8JN9sEYZp60A8';
    
    // Log configuration status (remove in production)
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        console.log('🔧 Development mode: Configuration loaded from config.js');
        console.log('📋 For production, inject environment variables during build');
    }
})();
