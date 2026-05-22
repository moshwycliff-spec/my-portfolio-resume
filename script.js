
        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    // Close mobile menu if open
                    if (window.innerWidth < 992) {
                        closeMenu();
                    }
                    
                    // Scroll to element
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Mobile menu functionality
        const menuToggle = document.getElementById('menuToggle');
        const navClose = document.getElementById('navClose');
        const sideNav = document.getElementById('sideNav');
        const navOverlay = document.getElementById('navOverlay');
        const themeToggle = document.getElementById('themeToggle');

        // OPEN MENU
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            sideNav.classList.add('active');
            navOverlay.classList.add('active');
            document.body.style.overflow = 'hidden'; 
        });

        // CLOSE MENU FUNCTION
        function closeMenu() {
            sideNav.classList.remove('active');
            navOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }

        navClose.addEventListener('click', closeMenu);
        navOverlay.addEventListener('click', closeMenu);

        // THEME LOGIC
        themeToggle.addEventListener('change', () => {
            if (themeToggle.checked) {
                document.body.classList.add('dark-mode');
                localStorage.setItem('theme', 'dark');
            } else {
                document.body.classList.remove('dark-mode');
                localStorage.setItem('theme', 'light');
            }
        });

        // LOAD SAVED THEME
        window.addEventListener('DOMContentLoaded', () => {
            if (localStorage.getItem('theme') === 'dark') {
                document.body.classList.add('dark-mode');
                themeToggle.checked = true;
            }
        });

        // CLOSE ON LINK CLICK (MOBILE)
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth < 992) closeMenu();
            });
        });
        // formarted whatsApp message script
        // WhatsApp Form Submission — Updated for your number: 256761339072
document.getElementById('whatsappForm')?.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // ✅ YOUR NUMBER — Uganda: +256 761 339 072 → 256761339072
    const phoneNumber = "256761339072";

    // Build clean, professional message
    let whatsappMessage = `Hello Mosh,\n\n`;
    whatsappMessage += `My name is ${name}.\n`;
    if (email) whatsappMessage += `Email: ${email}\n`;
    whatsappMessage += `\nI came across your portfolio and would like to discuss:\n\n`;
    whatsappMessage += `"${message}"\n\n`;
    whatsappMessage += `📎 I've attached the relevant file(s) for your reference.`;

    // Encode and open
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    // Open in new tab (mobile + desktop friendly)
    const whatsappWindow = window.open(whatsappUrl, '_blank');
    
    if (whatsappWindow) {
        // Success feedback
        alert("✅ WhatsApp is opening!\n\nPlease attach any files manually before sending.");
        // Optional: reset form
        this.reset();
    } else {
        // Fallback if popup blocked
        alert("⛔ Popup blocked!\n\nPlease allow popups, or tap the WhatsApp button in the hero section.");
    }
});
        