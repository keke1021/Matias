/* =============================================
   RESET LANDING PAGE - SCRIPTS
   Interactive behaviors and animations
   ============================================= */

// ============================================
// 1. INTERSECTION OBSERVER FOR SCROLL-TRIGGERED ANIMATIONS
// ============================================

const observerOptions = {
    threshold: 0.05,
    rootMargin: '0px 0px -100px 0px'
};

const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            fadeInObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections on load
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('section').forEach(section => {
        if (section.style.animation && section.style.animation.includes('fadeIn')) {
            fadeInObserver.observe(section);
        }
    });
});

// ============================================
// 2. SMOOTH SCROLL TO CTA
// ============================================

const ctaButtons = document.querySelectorAll('.cta-button');
const finalCtaSection = document.getElementById('final-cta');

ctaButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Don't prevent default for form submits
        if (button.type !== 'submit') {
            e.preventDefault();
        }
        
        // Scroll to final CTA section
        finalCtaSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});

// ============================================
// 3. FAQ ACCORDION
// ============================================

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        // Close all other items
        faqItems.forEach(otherItem => {
            if (otherItem !== item && otherItem.classList.contains('active')) {
                otherItem.classList.remove('active');
            }
        });
        
        // Toggle current item
        item.classList.toggle('active');
    });
});

// ============================================
// 4. HEADER SCROLL EFFECT
// ============================================

const header = document.querySelector('.header');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ============================================
// 5. FORM SUBMISSION
// ============================================

const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const whatsapp = contactForm.querySelector('input[type="tel"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Log form data
        console.log({
            name,
            email,
            whatsapp,
            message
        });
        
        // Show success message
        alert('¡Gracias! Te contactaremos pronto en WhatsApp.');
        
        // Reset form
        contactForm.reset();
    });
}

// ============================================
// 6. KEYBOARD ACCESSIBILITY
// ============================================

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            question.click();
        }
    });
});

// ============================================
// 7. MOBILE TOUCH INTERACTIONS
// ============================================

ctaButtons.forEach(button => {
    button.addEventListener('touchstart', function() {
        this.style.opacity = '0.8';
    });
    
    button.addEventListener('touchend', function() {
        this.style.opacity = '1';
    });
});

// ============================================
// 8. TIMELINE NUMBER INJECTION
// ============================================

const timelineSteps = document.querySelectorAll('.timeline-step');
const stepNumbers = ['1', '2', '3'];

timelineSteps.forEach((step, index) => {
    const dot = step.querySelector('.timeline-dot');
    if (dot && stepNumbers[index]) {
        dot.textContent = stepNumbers[index];
    }
});

console.log('RESET Landing Page - Scripts loaded successfully');
