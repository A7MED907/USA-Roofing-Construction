// Mobile Navigation Toggle
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(30, 58, 138, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(30, 58, 138, 0.95)';
        header.style.boxShadow = 'none';
    }
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Add fade-in class to elements
document.addEventListener('DOMContentLoaded', () => {
    const fadeElements = document.querySelectorAll('.service-card, .why-item, .review-card, .about-text, .about-image');
    fadeElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
});

// Contact Form Handling
const contactForm = document.getElementById('contact-form');
const formSuccess = document.createElement('div');
formSuccess.className = 'form-success';
formSuccess.textContent = 'Thank you for your message! We will contact you within 24 hours.';

const formError = document.createElement('div');
formError.className = 'form-error';

if (contactForm) {
    contactForm.insertBefore(formSuccess, contactForm.firstChild);
    contactForm.insertBefore(formError, contactForm.firstChild);

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Hide any existing messages
        formSuccess.style.display = 'none';
        formError.style.display = 'none';
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Basic validation
        if (!data.name || !data.phone || !data.email || !data.message) {
            formError.textContent = 'Please fill out all required fields.';
            formError.style.display = 'block';
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            formError.textContent = 'Please enter a valid email address.';
            formError.style.display = 'block';
            return;
        }
        
        // Phone validation (basic)
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (!phoneRegex.test(data.phone) || data.phone.length < 10) {
            formError.textContent = 'Please enter a valid phone number.';
            formError.style.display = 'block';
            return;
        }
        
        // Simulate form submission (replace with actual endpoint)
        try {
            // In a real implementation, you would send this to your backend
            // For demo purposes, we'll simulate a successful submission
            await simulateFormSubmission(data);
            
            // Show success message
            formSuccess.style.display = 'block';
            contactForm.reset();
            
            // Scroll to success message
            formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                formSuccess.style.display = 'none';
            }, 5000);
            
        } catch (error) {
            formError.textContent = 'There was an error sending your message. Please try again or call us directly.';
            formError.style.display = 'block';
        }
    });
}

// Simulate form submission (replace with actual API call)
async function simulateFormSubmission(data) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Log the data (in production, this would be sent to your server)
    console.log('Form submission data:', data);
    
    // You could integrate with services like:
    // - EmailJS (for direct email sending)
    // - Formspree, Netlify Forms, etc.
    // - Your own backend API
    
    return { success: true };
}

// Phone number formatting
document.querySelectorAll('input[type="tel"]').forEach(input => {
    input.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            if (value.length <= 3) {
                value = `(${value}`;
            } else if (value.length <= 6) {
                value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
            } else {
                value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
            }
        }
        e.target.value = value;
    });
});

// Add loading state to form submission
const submitButton = document.querySelector('.contact-form button[type="submit"]');
if (submitButton) {
    contactForm.addEventListener('submit', () => {
        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';
        
        // Re-enable after a delay (in case of error)
        setTimeout(() => {
            submitButton.disabled = false;
            submitButton.textContent = 'Send Message';
        }, 5000);
    });
}

// Counter animation for stats (if you add them later)
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Lazy loading for images (if you add more images later)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Add hover effects to service cards
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Track button clicks for analytics (optional)
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', (e) => {
        const buttonText = button.textContent.trim();
        const buttonType = button.classList.contains('btn-primary') ? 'primary' : 'secondary';
        
        // In a real implementation, you would send this to your analytics service
        console.log(`Button clicked: ${buttonText} (${buttonType})`);
        
        // Example: gtag('event', 'button_click', {
        //     'button_text': buttonText,
        //     'button_type': buttonType
        // });
    });
});

// Add current year to footer
document.addEventListener('DOMContentLoaded', () => {
    const yearElements = document.querySelectorAll('.current-year');
    const currentYear = new Date().getFullYear();
    yearElements.forEach(el => {
        el.textContent = currentYear;
    });
});

// Smooth reveal animation for sections
const revealSections = () => {
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (sectionTop < windowHeight * 0.75) {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }
    });
};

// Initialize reveal animations
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    revealSections();
});

window.addEventListener('scroll', revealSections);

// Add parallax effect to hero background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBg = document.querySelector('.hero-bg img');
    if (heroBg) {
        heroBg.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Call Us button (optional enhancement)
const emergencyButton = document.createElement('div');
emergencyButton.className = 'emergency-button';
emergencyButton.innerHTML = `
    <a href="tel:+18177738067">
        <i class="fas fa-phone-alt"></i>
        Call Us: (817) 773-8067
    </a>
`;
emergencyButton.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: linear-gradient(135deg, #dc2626, #b91c1c);
    color: white;
    padding: 15px 20px;
    border-radius: 50px;
    box-shadow: 0 4px 20px rgba(220, 38, 38, 0.4);
    z-index: 999;
    font-weight: 600;
    font-family: 'Montserrat', sans-serif;
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: 10px;
    transition: all 0.3s ease;
    animation: pulse 2s infinite;
`;

emergencyButton.addEventListener('mouseenter', () => {
    emergencyButton.style.transform = 'scale(1.05)';
});

emergencyButton.addEventListener('mouseleave', () => {
    emergencyButton.style.transform = 'scale(1)';
});

// Add pulse animation
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { box-shadow: 0 4px 20px rgba(220, 38, 38, 0.4); }
        50% { box-shadow: 0 4px 30px rgba(220, 38, 38, 0.6); }
        100% { box-shadow: 0 4px 20px rgba(220, 38, 38, 0.4); }
    }
    
    @media (max-width: 768px) {
        .emergency-button {
            bottom: 10px;
            right: 10px;
            padding: 12px 16px;
            font-size: 0.9rem;
        }
    }
`;
document.head.appendChild(style);

// Add emergency button to page
document.body.appendChild(emergencyButton);

// Hide emergency button on mobile when scrolling down, show when scrolling up
let lastScrollTop = 0;
let scrollTimer = null;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (window.innerWidth <= 768) {
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            emergencyButton.style.transform = 'translateY(100px)';
        } else {
            // Scrolling up
            emergencyButton.style.transform = 'translateY(0)';
        }
    }
    
    lastScrollTop = scrollTop;
    
    // Clear existing timer
    clearTimeout(scrollTimer);
    
    // Set new timer to show button after scrolling stops
    scrollTimer = setTimeout(() => {
        if (window.innerWidth <= 768) {
            emergencyButton.style.transform = 'translateY(0)';
        }
    }, 150);
});
