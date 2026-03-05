/**
 * Portafolio Personal - Jorge Jiménez
 * Archivo principal de JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    initLanguageToggle();
    initScrollAnimations();
    init3DCards();
    initActiveNav();
});

/**
 * Update the active navigation link based on scroll position
 */
function initActiveNav() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    const observerOptions = {
        root: null,
        rootMargin: '-40% 0px -60% 0px', // Trigger when section passes the middle
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Remove active class from all links
                navLinks.forEach(link => link.classList.remove('active'));

                // Add active class to corresponding link
                const id = entry.target.getAttribute('id');
                const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
}

/**
 * Idiomas / Language Toggle functionality
 */
function initLanguageToggle() {
    const langBtn = document.getElementById('lang-toggle');
    if (!langBtn) return;

    let currentLang = 'es'; // default

    langBtn.addEventListener('click', () => {
        // Toggle language
        currentLang = currentLang === 'es' ? 'en' : 'es';

        // Update button text
        langBtn.textContent = currentLang === 'es' ? 'EN' : 'ES';

        // Update content
        const elementsToTranslate = document.querySelectorAll('[data-es][data-en]');

        elementsToTranslate.forEach(el => {
            el.textContent = el.getAttribute(`data-${currentLang}`);
        });

        // Set html lang attribute for accessibility/SEO
        document.documentElement.lang = currentLang;
    });
}

/**
 * Intersection Observer for fade-in animations on scroll
 */
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                entry.target.classList.remove('hidden');
                // Optional: Stop observing once animated
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in-up');
    animatedElements.forEach(el => observer.observe(el));

    // Trigger immediately for elements potentially in view upon load
    setTimeout(() => {
        const heroContent = document.querySelector('.hero-content.fade-in-up');
        if (heroContent) {
            heroContent.classList.add('visible');
            heroContent.classList.remove('hidden');
        }
    }, 100);
}

/**
 * 3D Hover Effect for Project Cards using Vanilla JS
 */
function init3DCards() {
    const cards = document.querySelectorAll('.project-card');

    cards.forEach(card => {
        // Enable JS specific styling
        card.classList.add('js-active');
        const cardInner = card.querySelector('.project-card-inner');

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            // Get mouse position relative to the middle of the card
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            // Calculate rotation degrees (max rot: ~15 degrees)
            const rotateX = (y / (rect.height / 2)) * -10;
            const rotateY = (x / (rect.width / 2)) * 10;

            cardInner.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            // Reset to original position gently
            cardInner.style.transform = `rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        });
    });
}
