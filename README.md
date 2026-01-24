# Aayam - IMNU Business & Management Fest

A stunning, crystalline-themed event management website for Aayam, IMNU's premier Business & Management Fest, featuring dark aesthetics, neon accents, and premium effects.

## 🎨 Design Features

- **Crystalline UI**: Dark theme with golden accents and glass effects
- **Premium Theme**: Dark backgrounds with vibrant gold and warm accents
- **Smooth Animations**: Reveal effects, staggered animations, and premium transitions
- **Responsive Design**: Works perfectly on all devices
- **Premium Effects**: Glass morphism, backdrop blur, and custom scrollbars

## 🚀 Features

### Events
- **Dalal Street** - Stock market simulation (Team of 3)
- **Boardroom Crisis** - Corporate crisis simulation (Individual)
- **Brewed Perspectives** - Intellectual debate (Individual)
- **Paksh-Vipaksh** - Duo-debate competition (Team of 2)
- **Battle of the Bids** - Cricket auction (Team of 3)

### Public Site
- ✨ Beautiful crystalline landing page
- 📅 Event listings with premium card effects
- 📝 Dynamic registration forms for teams and individuals
- 💬 Contact form with institutional styling
- 🔔 Animated notifications

### Admin Panel
- 🔐 Secure login system
- 📊 Real-time statistics with glowing cards
- 👥 Registration management with search & filters
- 📧 Contact message viewer
- 📥 CSV export functionality
- 🎯 Advanced filtering by event, date range, and keywords
- 📄 Pagination for large datasets

## 📦 Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Database**: Supabase (PostgreSQL)
- **Styling**: Custom CSS with crystalline effects
- **Icons**: Bootstrap Icons (inline SVG)

## 🛠️ Setup Instructions

### 1. Supabase Database Setup

1. **Create a Supabase Account**
   - Go to [https://supabase.com](https://supabase.com)
   - Sign up for a free account
   - Create a new project

2. **Create Database Tables**

   Run these SQL queries in the Supabase SQL Editor:

   ```sql
   -- Event Registrations Table
   CREATE TABLE event_registrations (
       id BIGSERIAL PRIMARY KEY,
       event_id VARCHAR(50) NOT NULL,
       event_title VARCHAR(255) NOT NULL,
       full_name VARCHAR(255) NOT NULL,
       email VARCHAR(255) NOT NULL,
       phone VARCHAR(50),
       company VARCHAR(255),
       address TEXT,
       dietary_restrictions TEXT,
       comments TEXT,
       registration_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
       created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Contact Messages Table
   CREATE TABLE contact_messages (
       id BIGSERIAL PRIMARY KEY,
       name VARCHAR(255) NOT NULL,
       email VARCHAR(255) NOT NULL,
       subject VARCHAR(500) NOT NULL,
       message TEXT NOT NULL,
       submitted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
       created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Create unique constraint: one email per event
   CREATE UNIQUE INDEX unique_email_per_event 
   ON event_registrations(event_id, LOWER(email));

   -- Create indexes for better performance
   CREATE INDEX idx_registrations_event_id ON event_registrations(event_id);
   CREATE INDEX idx_registrations_email ON event_registrations(email);
   CREATE INDEX idx_registrations_date ON event_registrations(registration_date DESC);
   CREATE INDEX idx_messages_email ON contact_messages(email);
   CREATE INDEX idx_messages_date ON contact_messages(submitted_at DESC);
   ```

3. **Enable Row Level Security (Optional but Recommended)**

   ```sql
   -- Enable RLS
   ALTER TABLE event_registrations ENABLE ROW LEVEL SECURITY;
   ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

   -- Allow public inserts (for registration and contact forms)
   CREATE POLICY "Allow public insert" ON event_registrations
       FOR INSERT TO anon
       WITH CHECK (true);

   CREATE POLICY "Allow public insert" ON contact_messages
       FOR INSERT TO anon
       WITH CHECK (true);

   -- Allow authenticated users to read (for admin panel)
   CREATE POLICY "Allow authenticated read" ON event_registrations
       FOR SELECT TO authenticated
       USING (true);

   CREATE POLICY "Allow authenticated read" ON contact_messages
       FOR SELECT TO authenticated
       USING (true);

   -- Allow authenticated users to delete (for admin panel)
   CREATE POLICY "Allow authenticated delete" ON event_registrations
       FOR DELETE TO authenticated
       USING (true);
   ```

### 2. Configure Supabase Connection

1. **Get your Supabase credentials**
   - In your Supabase project, go to Settings > API
   - Copy your Project URL
   - Copy your anon/public API key

2. **Update `js/supabase-config.js`**
   ```javascript
   const SUPABASE_URL = 'https://your-project.supabase.co';
   const SUPABASE_ANON_KEY = 'your-anon-key-here';
   ```

### 3. Local Development

1. **Option 1: Use Live Server (VS Code)**
   - Install "Live Server" extension
   - Right-click `index.html` and select "Open with Live Server"

2. **Option 2: Use Python HTTP Server**
   ```bash
   python -m http.server 8000
   ```
   Then open `http://localhost:8000`

3. **Option 3: Use Node.js http-server**
   ```bash
   npx http-server
   ```

### 4. Admin Panel Access

- **URL**: `admin.html`
- **Default Credentials**:
  - Email: `admin@eventhub.com`
  - Password: `admin123`

⚠️ **Important**: Change these credentials in production!

To use real authentication:
1. Enable Supabase Auth in your project
2. Update the login logic in `js/admin.js`
3. Replace the simple check with Supabase auth:

```javascript
// Replace the simple auth with Supabase auth
const { data, error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password
});
```

## 📁 File Structure

```
duck/
├── index.html              # Homepage
├── event-detail.html       # Event details page
├── contact.html            # Contact page
├── admin.html              # Admin panel
├── css/
│   ├── main.css           # Core styles & variables
│   ├── home.css           # Homepage styles
│   ├── event-detail.css   # Event detail styles
│   ├── contact.css        # Contact page styles
│   ├── admin.css          # Admin panel styles
│   └── holographic.css    # Premium holographic effects
├── js/
│   ├── main.js            # Global JavaScript
│   ├── home.js            # Homepage interactions
│   ├── event-detail.js    # Event detail logic
│   ├── form-handler.js    # Form submissions
│   ├── supabase-config.js # Supabase connection & operations
│   └── admin.js           # Admin panel functionality
└── README.md              # This file
```

## 🎯 Usage

### For Users

1. **Browse Events**: Visit homepage to see available events
2. **View Details**: Click "Learn More" on any event
3. **Register**: Fill out the registration form
4. **Contact**: Use the contact page for inquiries

### For Administrators

1. **Login**: Access `/admin.html` and login
2. **View Stats**: Dashboard shows total registrations, events, and messages
3. **Manage Registrations**:
   - Search by name, email, or company
   - Filter by event or date range
   - View detailed information
   - Delete registrations
   - Export to CSV
4. **View Messages**:
   - Browse contact form submissions
   - Search messages
   - Export to CSV

## 🎨 Customization

### Colors

Edit CSS variables in `css/main.css`:

```css
:root {
    --gradient-holographic: linear-gradient(135deg, #ec4899 0%, #8b5cf6 50%, #06b6d4 100%);
    --shadow-neon-pink: 0 0 30px rgba(236, 72, 153, 0.5);
    /* Add your custom colors */
}
```

### Effects

Adjust holographic effects in `css/holographic.css`:
- Shimmer animation speed
- Glow intensity
- Gradient shifts
- Prismatic lighting

### Events

Update event data in `js/event-detail.js`:

```javascript
const events = {
    '1': {
        title: 'Your Event Name',
        category: 'Category',
        // ... more details
    }
};
```

## � Admin Setup & Security

### Creating Your First Admin User

**Option 1: Using Setup Page (Easiest)**
1. Open `setup-admin.html` in your browser
2. Enter admin email and strong password
3. Verify your email
4. **Delete `setup-admin.html` file** ⚠️
5. Login at `admin.html`

**Option 2: Via Supabase Dashboard**
1. Go to **Authentication** → **Users** → **Add User**
2. Enter email and password
3. Edit user → Add to **User Metadata**:
   ```json
   {"role": "admin"}
   ```

📖 **Full Security Guide**: See [SECURITY_SETUP.md](SECURITY_SETUP.md) for:
- Row Level Security (RLS) policies
- Email configuration
- 2FA setup
- Password reset
- Production checklist
- Troubleshooting

## 🔒 Security Features

✅ **Implemented:**
- Supabase Authentication (JWT tokens)
- Role-based access control (admin role required)
- Secure session management
- Auto token refresh
- Auth state monitoring
- Protected admin routes
- Email verification

🛡️ **Recommended (see SECURITY_SETUP.md):**
- Row Level Security (RLS) policies
- Custom SMTP configuration
- Two-Factor Authentication (2FA)
- Rate limiting (built-in to Supabase)
- Environment variables for keys

## 🚀 Deployment

### Netlify

1. Push your code to GitHub
2. Connect your repo to Netlify
3. Add environment variables for Supabase keys
4. Deploy!

### Vercel

1. Import project from GitHub
2. Add environment variables
3. Deploy

### Manual Deployment

1. Upload all files to your web hosting
2. Update Supabase config with production keys
3. Ensure HTTPS is enabled

## 📝 Database Schema

### event_registrations
- `id`: Unique identifier
- `event_id`: Event identifier
- `event_title`: Event name
- `full_name`: Registrant name
- `email`: Unique per event
- `phone`: Contact number
- `company`: Company name
- `address`: Full address
- `dietary_restrictions`: Dietary needs
- `comments`: Additional comments
- `registration_date`: Timestamp

### contact_messages
- `id`: Unique identifier
- `name`: Sender name
- `email`: Sender email
- `subject`: Message subject
- `message`: Message body
- `submitted_at`: Timestamp

## 🐛 Troubleshooting

### Forms not submitting?
- Check browser console for errors
- Verify Supabase credentials in `js/supabase-config.js`
- Ensure tables exist in your Supabase project

### Admin panel showing "No data"?
- Verify you're logged in
- Check Supabase RLS policies
- Ensure data exists in tables

### Styling issues?
- Clear browser cache
- Check that all CSS files are linked
- Verify CSS file paths are correct

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 📧 Support

For issues or questions, use the contact form on the website or create an issue on GitHub.

---

**Made with 💜 and holographic magic ✨**
