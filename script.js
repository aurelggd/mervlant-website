// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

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

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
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

// Add fade-in class to elements and observe them
document.addEventListener('DOMContentLoaded', () => {
    const elementsToAnimate = document.querySelectorAll('.feature-card, .product-card, .decoration-card, .service-item, .payment-card, .contact-item');
    
    elementsToAnimate.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
const submitButton = contactForm.querySelector('button[type="submit"]');
const originalButtonText = submitButton.innerHTML;

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Show loading state
    submitButton.innerHTML = '<span class="loading"></span> Envoi en cours...';
    submitButton.disabled = true;
    
    // Get form data
    const formData = new FormData(contactForm);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        subject: formData.get('subject'),
        message: formData.get('message')
    };
    
    // Simulate form submission (in real implementation, you would send to a server)
    try {
        await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate network delay
        
        // Create WhatsApp message
        const whatsappMessage = `Bonjour Merv Lant Apple,

Nouveau message depuis le site web:

Nom: ${data.name}
Email: ${data.email}
Téléphone: ${data.phone || 'Non renseigné'}
Sujet: ${data.subject}

Message:
${data.message}

Merci de me recontacter rapidement.`;
        
        const whatsappUrl = `https://wa.me/22961789265?text=${encodeURIComponent(whatsappMessage)}`;
        
        // Open WhatsApp
        window.open(whatsappUrl, '_blank');
        
        // Show success message
        showSuccessMessage('Message envoyé! Vous allez être redirigé vers WhatsApp.');
        
        // Reset form
        contactForm.reset();
        
    } catch (error) {
        console.error('Error:', error);
        showSuccessMessage('Erreur lors de l\'envoi. Veuillez réessayer ou nous contacter directement.', 'error');
    } finally {
        // Reset button
        submitButton.innerHTML = originalButtonText;
        submitButton.disabled = false;
    }
});

// Success message function
function showSuccessMessage(message, type = 'success') {
    // Remove existing messages
    const existingMessage = document.querySelector('.success-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `success-message ${type === 'error' ? 'error-message' : ''}`;
    messageDiv.textContent = message;
    
    // Add styles for error message
    if (type === 'error') {
        messageDiv.style.background = '#f44336';
    }
    
    // Insert after form
    contactForm.appendChild(messageDiv);
    
    // Show message
    setTimeout(() => {
        messageDiv.classList.add('show');
    }, 100);
    
    // Hide message after 5 seconds
    setTimeout(() => {
        messageDiv.classList.remove('show');
        setTimeout(() => {
            messageDiv.remove();
        }, 300);
    }, 5000);
}

// WhatsApp quick contact buttons
document.querySelectorAll('.btn-outline, .whatsapp-link').forEach(button => {
    if (button.textContent.includes('Commander') || button.textContent.includes('WhatsApp') || button.textContent.includes('Discuter')) {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            
            let message = 'Bonjour Merv Lant Apple, ';
            
            // Customize message based on context
            const productCard = button.closest('.product-card');
            const decorationCard = button.closest('.decoration-card');
            
            if (productCard) {
                const productName = productCard.querySelector('h3').textContent;
                message += `je suis intéressé(e) par ${productName}. Pouvez-vous me donner plus d'informations sur les prix et la disponibilité?`;
            } else if (decorationCard) {
                const decorationType = decorationCard.querySelector('h3').textContent;
                message += `je suis intéressé(e) par vos tableaux décoratifs de type ${decorationType}. Pouvez-vous me montrer votre catalogue?`;
            } else {
                message += 'je souhaite obtenir des informations sur vos produits et services.';
            }
            
            const whatsappUrl = `https://wa.me/22961789265?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        });
    }
});

// Product card hover effects
document.querySelectorAll('.product-card, .decoration-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-card');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Counter animation for statistics (if you want to add them later)
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        element.textContent = Math.floor(start);
        
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        }
    }, 16);
}

// Lazy loading for images
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
                img.src = img.dataset.src;
                img.classList.remove('lazy');
            }
            img.classList.add('loaded');
            imageObserver.unobserve(img);
        }
    });
}, {
    rootMargin: '50px'
});

// Observe all images for lazy loading
document.querySelectorAll('img').forEach(img => {
    img.classList.add('lazy');
    imageObserver.observe(img);
});

// Image error handling
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
        console.log('Image failed to load:', this.src);
        // You could set a fallback image here
        // this.src = 'path/to/fallback-image.jpg';
    });
    
    img.addEventListener('load', function() {
        this.classList.add('loaded');
    });
});

// Add loading animation to buttons on click
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function() {
        if (!this.classList.contains('loading')) {
            this.classList.add('loading');
            setTimeout(() => {
                this.classList.remove('loading');
            }, 1000);
        }
    });
});

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close mobile menu
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// Add focus styles for accessibility
document.querySelectorAll('.btn, .nav-link, input, textarea, select').forEach(element => {
    element.addEventListener('focus', () => {
        element.style.outline = '2px solid var(--primary-color)';
        element.style.outlineOffset = '2px';
    });
    
    element.addEventListener('blur', () => {
        element.style.outline = 'none';
    });
});

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll events
const debouncedScrollHandler = debounce(() => {
    // Your scroll handling code here
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// Add click tracking for analytics (optional)
function trackClick(element, action) {
    // In a real implementation, you would send this to your analytics service
    console.log(`User clicked: ${action} on ${element}`);
}

// Track important clicks
document.querySelectorAll('.btn-primary, .btn-secondary, .product-card button').forEach(element => {
    element.addEventListener('click', () => {
        trackClick(element.tagName, element.textContent.trim());
    });
});

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('Merv Lant Apple website loaded successfully!');
    
    // Add any initialization code here
    
    // Preload critical resources
    const criticalImages = ['mla logo noir@4x.png'];
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
});

// Service Worker registration for PWA (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
