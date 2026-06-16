// ============================================
// CSS (Comprehensive Software Solution)
// Main JavaScript File - Beginner Friendly
// ============================================

// IIFE (Immediately Invoked Function Expression)
// This creates a local scope and prevents global namespace pollution
(() => {
    
    // ============================================
    // HELPER FUNCTIONS
    // ============================================
    
    // $ function: Shorthand for querySelector
    // querySelector returns the FIRST element that matches a selector
    // Example: $(".btn") finds the first element with class "btn"
    const $ = (sel, root = document) => root.querySelector(sel);
    
    // $$ function: Shorthand for querySelectorAll (returns all matching elements)
    // We convert it to an array using Array.from() so we can use array methods
    // Example: $$(".btn") finds ALL elements with class "btn"
    const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

    // ============================================
    // FUNCTION 1: Set the Current Year in Footer
    // ============================================
    function setYear() {
        // Create a new Date object and get the current year
        const year = new Date().getFullYear();
        
        // Find all elements with data-year attribute and update their text
        $$("[data-year]").forEach((el) => (el.textContent = String(year)));
        
        // Example: <span data-year></span> becomes <span data-year>2026</span>
    }

    // ============================================
    // FUNCTION 2: Get Current Page Name
    // ============================================
    function getCurrentPage() {
        // window.location.pathname gets the current URL path
        // Example: "/project new/contact.html" -> ["project new", "contact.html"]
        const file = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
        
        // If result is empty string, default to "index.html"
        return file === "" ? "index.html" : file;
    }

    // ============================================
    // FUNCTION 3: Highlight Active Navigation Link
    // ============================================
    function initActiveNav() {
        // Get the name of the current page
        const page = getCurrentPage();
        
        // Loop through all navigation links
        $$(".nav a.nav-link").forEach((a) => {
            // Get the href attribute from the link
            const href = (a.getAttribute("href") || "").toLowerCase();
            
            // If the link matches the current page, add "active" class
            // CSS will style this with a different color
            if (href === page) a.classList.add("active");
        });
    }

    // ============================================
    // FUNCTION 4: Theme Toggle (Light/Dark Mode)
    // ============================================
    function initThemeToggle() {
        // Find the theme toggle button in the header
        const themeToggle = $("[data-theme-toggle]");
        if (!themeToggle) return; // Exit if button doesn't exist

        // Check if user previously chose dark mode
        const savedTheme = localStorage.getItem("theme");
        if (savedTheme === "dark") {
            // Add the "dark-theme" class to enable dark mode
            document.documentElement.classList.add("dark-theme");
        }

        // Listen for button clicks
        themeToggle.addEventListener("click", () => {
            // Toggle the "dark-theme" class on/off
            // This returns true if the class was added, false if removed
            const isDark = document.documentElement.classList.toggle("dark-theme");
            
            // Save the user's preference so it persists on next visit
            localStorage.setItem("theme", isDark ? "dark" : "light");
            
            // Change the button icon (moon/sun emoji)
            themeToggle.textContent = isDark ? "☀️" : "🌙";
        });

        // Set the initial icon based on current theme
        const isDark = document.documentElement.classList.contains("dark-theme");
        themeToggle.textContent = isDark ? "☀️" : "🌙";
    }

    // ============================================
    // FUNCTION 5: Mobile Navigation Menu
    // ============================================
    function initMobileNav() {
        // Find the burger menu button and mobile nav menu
        const toggle = $("[data-mobile-toggle]");
        const mobileNav = $("[data-mobile-nav]");
        if (!toggle || !mobileNav) return; // Exit if elements don't exist

        // Helper function to open/close the mobile menu
        function setOpen(open) {
            // Add or remove the "open" class to show/hide the menu
            mobileNav.classList.toggle("open", open);
            
            // Update the aria-expanded attribute for accessibility
            toggle.setAttribute("aria-expanded", String(open));
        }

        // When user clicks the burger button, toggle the menu
        toggle.addEventListener("click", () => {
            const open = !mobileNav.classList.contains("open");
            setOpen(open);
        });

        // Close menu when user clicks outside the header
        document.addEventListener("click", (e) => {
            if (!(e.target instanceof Element)) return;
            const header = e.target.closest("[data-header]");
            if (!header) setOpen(false);
        });

        // Close menu when user presses Escape key
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") setOpen(false);
        });
    }

    // ============================================
    // FUNCTION 6: Show Success Message
    // ============================================
    function showSuccess(form) {
        // Find the success message element inside the form
        const alert = $("[data-form-success]", form);
        if (!alert) return; // Exit if alert doesn't exist

        // Make the alert visible
        alert.hidden = false;
        
        // Hide the alert after 5 seconds
        setTimeout(() => {
            alert.hidden = true;
        }, 5000); // 5000 milliseconds = 5 seconds
    }

    // ============================================
    // FUNCTION 7: Handle Consultation Form Submission
    // ============================================
    function initContactForm() {
        // Find the contact form
        const form = $("[data-contact-form]");
        if (!form) return; // Exit if form doesn't exist

        // Listen for form submission
        form.addEventListener("submit", (e) => {
            // Prevent the default form behavior (page reload)
            e.preventDefault();
            
            // Create a FormData object from the form
            const formData = new FormData(form);
            
            // Convert FormData to a regular JavaScript object
            // Example: { name: "John", email: "john@example.com", ... }
            const data = Object.fromEntries(formData.entries());

            // Check if user requested urgent consultation
            const isUrgent = data.urgent === "yes";
            
            // Get existing consultation requests from browser storage
            const inbox = JSON.parse(localStorage.getItem("consultationRequests") || "[]");
            
            // Create a new consultation request object
            const request = {
                ...data,                                    // Include all form data
                createdAt: new Date().toISOString(),       // Add timestamp
                isUrgent: isUrgent,                         // Mark if urgent
                priority: isUrgent ? "HIGH" : "NORMAL",    // Set priority
                status: "pending"                           // Set status
            };
            
            // Add the new request to the array
            inbox.push(request);
            
            // Save everything back to browser storage
            localStorage.setItem("consultationRequests", JSON.stringify(inbox));

            // Log urgent requests to console for immediate visibility
            if (isUrgent) {
                console.log("🚨 URGENT CONSULTATION REQUEST:", request);
            }

            // Clear all form fields
            form.reset();
            
            // Show success message to user
            showSuccess(form);
        });
    }

    // ============================================
    // FUNCTION 8: Handle Authentication Forms
    // ============================================
    function initAuthForms() {
        // Find all forms with data-auth-form attribute
        $$("[data-auth-form]").forEach((form) => {
            // Listen for form submission
            form.addEventListener("submit", (e) => {
                // Prevent page reload
                e.preventDefault();
                
                // Get the authentication mode (login or signup)
                const mode = form.getAttribute("data-auth-mode") || "login";
                
                // Get form data
                const data = Object.fromEntries(new FormData(form).entries());

                // If user is signing up, save their info
                if (mode === "signup") {
                    const users = JSON.parse(localStorage.getItem("demoUsers") || "[]");
                    users.push({
                        id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
                        email: String(data.email || "").toLowerCase(),
                        firstName: data.firstName || "",
                        lastName: data.lastName || "",
                        createdAt: new Date().toISOString(),
                    });
                    localStorage.setItem("demoUsers", JSON.stringify(users));
                }

                // If user is logging in, save their session
                if (mode === "login") {
                    localStorage.setItem(
                        "demoSession",
                        JSON.stringify({
                            email: String(data.email || "").toLowerCase(),
                            createdAt: new Date().toISOString(),
                        }),
                    );
                }

                // Clear form fields
                form.reset();
                
                // Show success message
                showSuccess(form);
            });
        });
    }

    // ============================================
    // FUNCTION 9: Smooth Scroll for Anchor Links
    // ============================================
    function initHashScrollOffset() {
        // Check if URL has a hash (example: page.html#section-id)
        if (!window.location.hash) return;
        
        // Get the element that matches the hash ID
        const el = document.getElementById(window.location.hash.slice(1));
        if (!el) return; // Exit if element doesn't exist

        // Wait a bit, then scroll smoothly to the element
        setTimeout(() => {
            // Get position of element
            const y = el.getBoundingClientRect().top + window.scrollY - 92;
            
            // Scroll to that position with smooth animation
            window.scrollTo({ top: y, behavior: "smooth" });
        }, 50); // Small delay to ensure DOM is ready
    }

    // ============================================
    // API FUNCTIONS - Backend Integration
    // ============================================

    // API Configuration - Update baseURL with your backend server
    const API_BASE_URL = "https://api.example.com"; // Change this to your API
    const API_TIMEOUT = 10000; // 10 seconds timeout

    // ============================================
    // FUNCTION 10: Send Consultation Request to Backend
    // ============================================
    async function sendConsultationRequest(formData) {
        // This function sends form data to your backend API
        // Example usage: sendConsultationRequest({ name: "John", email: "john@example.com", ... })
        
        try {
            // Make a POST request to the backend
            const response = await fetch(`${API_BASE_URL}/consultations`, {
                method: "POST",                    // POST = sending data
                headers: {
                    "Content-Type": "application/json", // Data format
                    "Accept": "application/json"
                },
                body: JSON.stringify(formData)    // Convert object to JSON string
            });

            // If response is not ok (200-299), throw an error
            if (!response.ok) {
                throw new Error(`API error: ${response.status}`);
            }

            // Parse the response as JSON
            const result = await response.json();
            
            // Log success for debugging
            console.log("✅ Consultation sent successfully:", result);
            
            return result;
        } catch (error) {
            // If request fails (network error, timeout, etc)
            console.error("❌ Failed to send consultation:", error.message);
            
            // Return error object
            return { error: true, message: error.message };
        }
    }

    // ============================================
    // FUNCTION 11: Fetch Available Industries
    // ============================================
    async function fetchIndustries() {
        // This function gets the list of available industries from the backend
        // Used to populate dropdown menus
        
        try {
            // Make a GET request to fetch industries
            const response = await fetch(`${API_BASE_URL}/industries`, {
                method: "GET",
                headers: { "Accept": "application/json" }
            });

            if (!response.ok) {
                throw new Error(`Failed to fetch industries: ${response.status}`);
            }

            // Parse and return the industries list
            const industries = await response.json();
            console.log("✅ Industries loaded:", industries);
            
            return industries;
        } catch (error) {
            console.error("❌ Failed to load industries:", error.message);
            
            // Return default industries as fallback
            return [
                "Technology",
                "Finance",
                "Healthcare",
                "Manufacturing",
                "Retail",
                "Education"
            ];
        }
    }

    // ============================================
    // FUNCTION 12: Validate Email Address
    // ============================================
    async function validateEmail(email) {
        // This function checks if an email address is valid
        // Returns true if valid, false if invalid
        
        // First, do a simple local validation
        const localRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!localRegex.test(email)) {
            console.warn("⚠️ Email format is invalid");
            return false;
        }

        try {
            // Optional: Call backend to do deeper validation
            const response = await fetch(`${API_BASE_URL}/validate-email`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email })
            });

            if (!response.ok) {
                return false;
            }

            const result = await response.json();
            return result.isValid === true;
        } catch (error) {
            // If API fails, return local validation result
            console.log("⚠️ Using local email validation only");
            return localRegex.test(email);
        }
    }

    // ============================================
    // FUNCTION 13: Send Email via Email Service
    // ============================================
    async function sendEmail(to, subject, message) {
        // This function sends an email through your backend
        // Example: sendEmail("client@example.com", "Proposal", "Here's your proposal...")
        
        try {
            const response = await fetch(`${API_BASE_URL}/send-email`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    to,           // recipient email
                    subject,      // email subject
                    message,      // email body
                    from: "no-reply@css-solutions.com" // sender email
                })
            });

            if (!response.ok) {
                throw new Error(`Email failed: ${response.status}`);
            }

            const result = await response.json();
            console.log("✅ Email sent successfully");
            
            return result;
        } catch (error) {
            console.error("❌ Failed to send email:", error.message);
            return { error: true, message: error.message };
        }
    }

    // ============================================
    // FUNCTION 14: Get Consultation Request Status
    // ============================================
    async function getConsultationStatus(requestId) {
        // This function checks the status of a consultation request
        // Example: getConsultationStatus("12345")
        
        try {
            const response = await fetch(`${API_BASE_URL}/consultations/${requestId}`, {
                method: "GET",
                headers: { "Accept": "application/json" }
            });

            if (!response.ok) {
                throw new Error(`Failed to get status: ${response.status}`);
            }

            const result = await response.json();
            console.log("✅ Consultation status:", result.status);
            
            return result;
        } catch (error) {
            console.error("❌ Failed to get consultation status:", error.message);
            return { error: true, message: error.message };
        }
    }

    // ============================================
    // FUNCTION 15: Fetch Company Services
    // ============================================
    async function fetchServices() {
        // This function gets the list of services from the backend
        // Used to display on the services page
        
        try {
            const response = await fetch(`${API_BASE_URL}/services`, {
                method: "GET",
                headers: { "Accept": "application/json" }
            });

            if (!response.ok) {
                throw new Error(`Failed to fetch services: ${response.status}`);
            }

            const services = await response.json();
            console.log("✅ Services loaded:", services);
            
            return services;
        } catch (error) {
            console.error("❌ Failed to load services:", error.message);
            
            // Return default services as fallback
            return [
                { id: "erp", name: "ERP Solutions", description: "Enterprise Resource Planning" },
                { id: "cloud", name: "Cloud Services", description: "Cloud Infrastructure & Migration" },
                { id: "security", name: "Cybersecurity", description: "Security & Compliance" },
                { id: "data", name: "Data & AI", description: "Analytics & Artificial Intelligence" }
            ];
        }
    }

    // ============================================
    // FUNCTION 16: Create Generic Fetch Helper
    // ============================================
    async function apiCall(endpoint, options = {}) {
        // This is a generic helper function for making API calls
        // Usage: apiCall("/consultations", { method: "POST", data: {...} })
        
        const {
            method = "GET",
            data = null,
            timeout = API_TIMEOUT
        } = options;

        try {
            const fetchOptions = {
                method,
                headers: { "Content-Type": "application/json" }
            };

            if (data) {
                fetchOptions.body = JSON.stringify(data);
            }

            // Create a timeout promise
            const timeoutPromise = new Promise((_, reject) =>
                setTimeout(() => reject(new Error("Request timeout")), timeout)
            );

            // Race between actual request and timeout
            const response = await Promise.race([
                fetch(`${API_BASE_URL}${endpoint}`, fetchOptions),
                timeoutPromise
            ]);

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error(`❌ API call failed: ${error.message}`);
            return { error: true, message: error.message };
        }
    }

    // ============================================
    // INITIALIZATION - Run all functions on page load
    // ============================================
    setYear();                    // Set copyright year in footer
    initActiveNav();              // Highlight current page in nav
    initThemeToggle();            // Setup dark/light mode toggle
    initMobileNav();              // Setup mobile menu functionality
    initContactForm();            // Setup consultation form
    initAuthForms();              // Setup login/signup forms
    initHashScrollOffset();        // Setup smooth scrolling for anchors

    // ============================================
    // EXPOSE APIs GLOBALLY (for testing in console)
    // ============================================
    // You can now test APIs directly in browser console:
    // sendConsultationRequest({ name: "John", email: "john@example.com" })
    // fetchIndustries()
    // validateEmail("test@example.com")
    // sendEmail("user@example.com", "Hello", "Test message")
    window.API = {
        sendConsultationRequest,
        fetchIndustries,
        validateEmail,
        sendEmail,
        getConsultationStatus,
        fetchServices,
        apiCall
    };

})(); // End of IIFE
