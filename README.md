# CSS Single Template — Modernized

This repository contains a static frontend served from `public/` and a modular Node.js backend under `backend/` with MySQL persistence.

Quick start (local):

1. Install dependencies

```bash
npm install
```

2. Create `.env` (see `.env.example`) and adjust credentials.

3. Start development server

```bash
npm run dev
# or
npm run dev:backend
```

4. Run tests

```bash
npm test
```

Docker (dev with MySQL):

```bash
docker-compose up --build
```

Project layout:

- `backend/` — Express app, routes, mailer, logger, and config
- `public/` — static frontend (served by the backend)
- `tests/` — Jest unit tests

Next improvements:
- Add integration tests with a test database
- Add request validation (`express-validator`)
- Harden production env variables and secrets
# CSS - Comprehensive Software Solution

A modern, professional website for a B2B enterprise technology services company. Built with clean HTML, CSS, and beginner-friendly JavaScript.

![Status](https://img.shields.io/badge/status-active-success)
![HTML5](https://img.shields.io/badge/HTML5-✓-blue)
![CSS3](https://img.shields.io/badge/CSS3-✓-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-✓-yellow)

---

## 📋 Features

### ✨ User Features
- 🌙 **Dark/Light Theme Toggle** - Switch between light and dark modes
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- 📧 **Professional Contact Form** - Collect consultation requests securely
- 🚀 **Smooth Navigation** - Active page highlighting and smooth scrolling
- ⚡ **Fast Performance** - Lightweight code and responsive layout
- 📍 **Services Showcase** - Detailed pages for ERP, Cloud, Cybersecurity, Data & AI

### 🔧 Developer Features
- Node.js backend with Express and MySQL storage
- Secure API endpoints with rate limiting and security headers
- Protected admin dashboard with secure session-based login
- Clean JavaScript and CSS organization
- Form validation and backend data persistence
- Local environment configuration with `.env`

---

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Node.js 18+ and npm installed
- MySQL server installed (XAMPP or native MySQL)

### Installation

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd css_single_Templete
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create the database**
   - Open phpMyAdmin or MySQL CLI
   - Run `create_tables.sql`
   - Confirm the database name is `css_website`

4. **Create environment configuration**
   ```bash
   cp .env.example .env
   ```
   - Update `DB_HOST`, `DB_USER`, `DB_PASS`, and `DB_NAME` if needed
   - Set `SESSION_SECRET`, `ADMIN_USER`, and `ADMIN_PASS` for the admin dashboard

5. **Start the backend**
   ```bash
   npm start
   ```

6. **Open the website**
   - Visit `http://localhost:3000/index.html`
   - Note: If you serve the static files via another local server (for example Apache on port 80), the frontend origin will differ from the Node backend. In that case either:
     - Serve the frontend using the Node server (recommended), or
     - Edit `script.js` and set `API_BASE_URL` to `http://localhost:3000/api` so the client targets the backend port explicitly.

7. **View admin dashboard**
   - Visit `http://localhost:3000/admin`
   - Use the `ADMIN_USER` and `ADMIN_PASS` credentials from `.env`

### File Structure
```
css_single_Templete/
├── index.html          # Home page
├── services.html       # Services & solutions
├── about.html          # Company information
├── contact.html        # Contact & consultation form
├── styles.css          # All styling & themes
├── script.js           # Frontend interactivity
├── server.js           # Node.js Express backend server
├── db.js               # MySQL connection helper
├── create_tables.sql   # MySQL schema for consultation requests
├── .env.example        # Example environment configuration
├── package.json        # Node.js dependencies and scripts
├── .gitignore          # Ignored local files
└── README.md           # This file
```

---

## 📖 Quick Start Guide

### For Beginners
1. **Explore** `script.js` - all functions have detailed comments
2. **Try** making small changes to see what happens
3. **Debug** using Browser DevTools (F12)

### For Users
1. Open `http://localhost:3000/index.html` in your browser
2. Click the theme toggle (🌙/☀️) to switch themes
3. Use the "Send us an email" button to access the consultation form
4. Fill out the form with your details - the data is saved securely to MySQL

### For Developers
See the [Development Guide](#-development-guide) below

---

## 🎨 Themes

### Light Mode (Default)
- White background
- Dark blue text
- Professional blue accents

### Dark Mode
- Navy blue background
- Light gray text
- Optimized for low-light environments

**User preference is saved automatically** - no need to select theme again!

---

## 📋 Pages Overview

| Page | Purpose | Key Elements |
|------|---------|--------------|
| **index.html** | Home/Landing | Hero section, services overview, company highlights |
| **services.html** | Solutions | Detailed service descriptions by industry & solution type |
| **about.html** | Company Info | Values, team info, company mission |
| **contact.html** | Consultation | Advanced form for collecting consultation requests |
| **server.js** | Node backend | Express server with MySQL consultation API |
| **db.js** | Database helper | MySQL connection pool configuration |
| **create_tables.sql** | Database schema | MySQL setup for `consultation_requests` |
| **.env.example** | Environment | Example Node environment config |

---

## 🔌 Features Explained

### Theme Toggle
```javascript
// Click 🌙 button to switch themes
// Preference saved to browser storage
// CSS variables update automatically
```

**Try it:** Click the 🌙 button in the header - page colors change instantly!

### Mobile Menu
```javascript
// Click ☰ on mobile to open/close navigation
// Automatically closes when you click outside or press Escape
```

**Try it:** Resize browser to mobile size and click the burger menu!

### Consultation Form
```javascript
// Fill out the form with your details
// Check "Urgent" checkbox for immediate attention
// Data sent securely to the MySQL backend
```

**Try it:** Fill the form on contact.html and submit it to save the request in the backend database.

### Active Navigation
```javascript
// Current page link is automatically highlighted
// Uses CSS "active" class
```

**Try it:** Click different nav links - notice the active highlight moves!

---

## 🛠️ Development Guide

### Key Files to Know

#### styles.css
- Line 37: Theme color variables
- Line 60-72: Dark theme CSS
- Line 160+: Component styling (buttons, forms, etc.)

#### script.js
- Line 1-50: Helper functions
- Line 52-80: Theme toggle functionality
- Line 82-120: Mobile navigation
- Line 122-150: Consultation form handling

### Making Changes

#### Change Theme Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary: #2563eb;     /* Blue - change to any color */
    --bg: #ffffff;          /* White - change background */
    --text: #0f172a;        /* Dark blue - change text color */
}
```

#### Add New Navigation Link
Edit HTML in any page (example: `index.html`):
```html
<nav>
    <a href="index.html">Home</a>
    <a href="services.html">Services</a>
    <a href="about.html">About</a>
    <a href="contact.html">Contact</a>
    <a href="blog.html">Blog</a>  <!-- Add here -->
</nav>
```

#### Change Form Fields
Edit `contact.html` form section - add/remove `<input>` or `<select>` fields:
```html
<input name="field-name" required>  <!-- New field -->
```

JavaScript automatically captures all form fields!

#### Modify Success Message
Edit in `contact.html`:
```html
<div class="alert success" hidden data-form-success>
    ✓ Your custom success message here
</div>
```

### Debugging

Open **Browser DevTools** (Press F12):

1. **Console Tab** - See errors and debug messages
2. **Elements Tab** - Inspect HTML structure
3. **Network Tab** - Inspect API requests to `/api/consultations`

### Server-side email (optional)

This project can send notification emails when a consultation form is submitted. Configure SMTP settings in your `.env` file. If you do not provide SMTP settings, the server will create an Ethereal test account and print preview URLs to the server log so you can view the rendered emails in your browser.

To view the preview URLs (when using the default Ethereal fallback):

```bash
tail -f /tmp/css_server.log
# look for lines containing 'Admin email preview URL' or 'User email preview URL'
```

To send real emails, set the following in `.env`:

```
SMTP_HOST=smtp.yourprovider.com
SMTP_PORT=587
SMTP_USER=your_smtp_user
SMTP_PASS=your_smtp_password
EMAIL_FROM=no-reply@yourdomain.com
ADMIN_EMAIL=ops@yourdomain.com
```


**Add debugging to your code:**
```javascript
console.log("Debug message:", variable);  // Print to console
console.error("Error found!");            // Print errors
```

---

## 📊 Consultation Data

Form submissions are saved securely in the MySQL database by the backend API.

To verify submissions:

1. Open DevTools (F12)
2. Go to Network tab
3. Submit the contact form
4. Verify the POST request to `/api/consultations`
5. Check the database table `consultation_requests`

**Note:** The current project stores consultation requests in MySQL. Email delivery is not implemented yet, but you can add an email service later.

---

## 🎓 Learning Resources

### JavaScript Learning
- 🌐 [MDN Web Docs](https://developer.mozilla.org/)
- 🎓 [JavaScript.info](https://javascript.info/)

### CSS Learning
- 🎨 [CSS Tricks](https://css-tricks.com/)
- 📚 [MDN CSS Guide](https://developer.mozilla.org/en-US/docs/Web/CSS)

### HTML Learning
- 📄 [HTML5 Spec](https://html.spec.whatwg.org/)
- 🌐 [MDN HTML Guide](https://developer.mozilla.org/en-US/docs/Web/HTML)

---

## 🐛 Troubleshooting

### Theme not saving
**Problem:** Theme resets when I refresh the page
**Solution:** Check if browser storage is enabled (usually is by default)

### Form not submitting
**Problem:** Form doesn't appear to submit
**Solution:** 
- Check DevTools Console (F12) for errors
- Ensure all required fields are filled
- Try refreshing the page

### Mobile menu stuck
**Problem:** Mobile menu won't close
**Solution:** Press Escape key or reload page

### Pages not linking correctly
**Problem:** Links lead to 404 pages
**Solution:** Make sure all HTML files are in the same folder

---

## 📱 Browser Support

| Browser | Support |
|---------|---------|
| Chrome | ✅ Full |
| Firefox | ✅ Full |
| Safari | ✅ Full |
| Edge | ✅ Full |
| IE 11 | ⚠️ Limited (localStorage works, some CSS may not) |

---

## 📝 Code Comments

The entire codebase is heavily commented for beginners. Every function includes:
- What it does
- How it works
- Examples of use

**Read the comments!** They're there to help you learn.

---

## 🤝 Contributing

Found an issue or want to improve something? 

1. Make a copy of the file
2. Make your changes
3. Test thoroughly
4. Document what you changed
5. Share your improvements!

---

## 📄 License

This project is provided as-is for learning and educational purposes.

---

## 🎯 Next Steps

### For Learning:
1. Review `script.js` comments
2. Make small modifications
3. Build something awesome!

### For Production Use:
1. Add backend API integration
2. Set up proper form validation
3. Implement email sending
4. Add analytics tracking
5. Optimize performance
6. Deploy to hosting service

---

## 📞 Support

- **How does [feature] work?** Look for comments in `script.js`
- **Browser errors?** Open DevTools (F12) and check Console tab
- **Need help?** Use MDN Web Docs or JavaScript.info

---

## ✨ Features Checklist

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Dark/light theme toggle
- ✅ Professional consultation form
- ✅ Active navigation highlighting
- ✅ Smooth scrolling
- ✅ Mobile menu
- ✅ Database-backed data persistence
- ✅ Form validation
- ✅ Beginner-friendly code
- ✅ Extensive comments and documentation
- ✅ No external dependencies
- ✅ Fast performance

---

**Last Updated:** June 2026  
**Version:** 1.0  
**Status:** ✅ Ready to use and learn from!

---

Made with ❤️ for learners and developers everywhere. Happy coding! 🚀
