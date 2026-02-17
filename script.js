// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.reveal');

const scrollReveal = () => {
    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            el.classList.add('active');
        }
    });
};

// Listen for scroll events
window.addEventListener('scroll', scrollReveal);

// Run once on load to show elements already in view
window.addEventListener('load', scrollReveal);

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Contact Form Submission (Visual Feedback)
const form = document.querySelector('.contact-form');
if(form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('.btn');
        const originalText = btn.innerText;
        
        btn.innerText = "Sending...";
        btn.style.opacity = "0.7";
        
        setTimeout(() => {
            btn.innerText = "Message Sent!";
            btn.style.background = "#10b981"; // Success Green
            form.reset();
            
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = "var(--gradient)";
                btn.style.opacity = "1";
            }, 3000);
        }, 1500);
    });
}