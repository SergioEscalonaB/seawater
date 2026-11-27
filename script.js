document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // Header Scroll Effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Navigation Toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const toggleIcon = mobileToggle.querySelector('i');

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const isActive = navMenu.classList.contains('active');
        
        // Update menu icon
        if (isActive) {
            mobileToggle.innerHTML = '<i data-lucide="x"></i>';
        } else {
            mobileToggle.innerHTML = '<i data-lucide="menu"></i>';
        }
        lucide.createIcons();
    });

    // Close Menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileToggle.innerHTML = '<i data-lucide="menu"></i>';
            lucide.createIcons();
        });
    });

    // Navigation Active Link Tracker on Scroll
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // Contact Form Submission (Format for WhatsApp)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const vessel = document.getElementById('vessel').value.trim();
            const port = document.getElementById('port').value;
            const message = document.getElementById('message').value.trim();

            // WhatsApp Message Formatting
            const whatsappNumber = '573004471043';
            const baseText = `Hello SEAWATER SUPPLY CO team! I'd like to request a quote for vessel supplies.\n\n` +
                             `*Inquiry details*\n` +
                             `*Name:* ${name}\n` +
                             `*Vessel Name:* ${vessel}\n` +
                             `*Destination Port:* ${port}\n\n` +
                             `*Requirements/Provisions List:*\n${message}`;

            const encodedText = encodeURIComponent(baseText);
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

            // Open WhatsApp link in a new window
            window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        });
    }

    // Scroll Reveal (Simple Fade In)
    const revealElements = document.querySelectorAll('.about-info, .mv-card, .portfolio-card, .value-card, .gallery-card, .contact-box');
    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.85;
        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            if (elTop < triggerBottom) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    };

    // Initial styles for animations
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    });

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load

    // Infinite Marquee for Authorizations & Certifications
    const initAuthorizationsMarquee = () => {
        const track = document.getElementById('authorizationsMarqueeTrack');
        if (!track) return;

        const initialGroup = track.querySelector('.marquee-group');
        if (!initialGroup) return;

        // Cache original base items
        if (!track._originalItems) {
            track._originalItems = Array.from(initialGroup.querySelectorAll('.marquee-item')).map(item => item.cloneNode(true));
        }

        const baseItems = track._originalItems;
        if (!baseItems || baseItems.length === 0) return;

        // Calculate repetitions so each group comfortably spans wide screens
        const approxItemWidth = 290; // card width + gap
        const minTargetWidth = Math.max(window.innerWidth * 1.5, 2400);
        const repetitions = Math.max(4, Math.ceil(minTargetWidth / (baseItems.length * approxItemWidth)));

        // Populate initial group
        initialGroup.innerHTML = '';
        for (let i = 0; i < repetitions; i++) {
            baseItems.forEach(item => {
                initialGroup.appendChild(item.cloneNode(true));
            });
        }

        // Remove any previous duplicate group
        const existingClone = track.querySelector('.marquee-group-clone');
        if (existingClone) existingClone.remove();

        // Create duplicate group for seamless infinite loop
        const cloneGroup = initialGroup.cloneNode(true);
        cloneGroup.classList.add('marquee-group-clone');
        cloneGroup.setAttribute('aria-hidden', 'true');
        track.appendChild(cloneGroup);
    };

    initAuthorizationsMarquee();

    let resizeMarqueeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeMarqueeTimer);
        resizeMarqueeTimer = setTimeout(initAuthorizationsMarquee, 300);
    });
});
