
// Navigation and page initialization
document.addEventListener('DOMContentLoaded', () => {
    const navMenu = document.getElementById('navMenu');
    const hamburger = document.getElementById('hamburger');
    const contactForm = document.getElementById('contactForm');

    // Safe hamburger toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
                navMenu.classList.remove('active');
            }
        });
    }

    // Contact form submission (guarded)
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form data safely
            const formData = {
                name: document.getElementById('name')?.value || '',
                email: document.getElementById('email')?.value || '',
                company: document.getElementById('company')?.value || '',
                service: document.getElementById('service')?.value || '',
                message: document.getElementById('message')?.value || ''
            };

            console.log('Form submitted:', formData);
            alert('Thank you for your message! We will get back to you within 24 hours.');
            contactForm.reset();
        });
    }

    // Smooth scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});

// Hide loader when everything is loaded (including images)
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (loader) {
        loader.setAttribute('aria-hidden', 'true');
        // Remove from accessibility tree after transition
        setTimeout(() => loader.style.display = 'none', 400);
    }
});
