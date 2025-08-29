// Main application JavaScript for Label Nation website
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all components
    initMobileNavigation();
    initScrollAnimations();
    initCompatibilityDemo();
    initContactForm();
    initParallaxEffects();
    initPerformanceOptimizations();
    
    console.log('Label Nation website loaded successfully');
});

// Mobile Navigation Toggle
function initMobileNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger lines
            const spans = navToggle.querySelectorAll('span');
            navToggle.classList.toggle('active');
            
            if (navToggle.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(7px, 7px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
        // Close mobile menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                const spans = navToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }
}

// Scroll-triggered animations using Intersection Observer
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-animate]');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                // Add staggered delay for grouped elements
                const index = Array.from(entry.target.parentElement.children).indexOf(entry.target);
                entry.target.style.transitionDelay = `${index * 0.1}s`;
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Interactive compatibility demonstration for resources page
function initCompatibilityDemo() {
    const selectorOptions = document.querySelectorAll('.selector-option');
    const componentDetails = document.querySelectorAll('.component-details');
    
    if (selectorOptions.length > 0) {
        selectorOptions.forEach(option => {
            option.addEventListener('click', function() {
                const component = this.getAttribute('data-component');
                
                // Update active states
                selectorOptions.forEach(opt => opt.classList.remove('active'));
                this.classList.add('active');
                
                // Show corresponding details
                componentDetails.forEach(detail => {
                    detail.classList.remove('active');
                    if (detail.getAttribute('data-component') === component) {
                        detail.classList.add('active');
                    }
                });
                
                // Add pulse effect
                this.style.animation = 'none';
                setTimeout(() => {
                    this.style.animation = 'selector-pulse 0.6s ease-out';
                }, 10);
            });
        });
        
        // Auto-cycle through options every 4 seconds for demonstration
        let currentIndex = 0;
        setInterval(() => {
            if (!document.querySelector('.selector-option:hover')) {
                currentIndex = (currentIndex + 1) % selectorOptions.length;
                selectorOptions[currentIndex].click();
            }
        }, 4000);
    }
}

// Contact form handling and mailto integration
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const name = formData.get('name');
            const company = formData.get('company');
            const industry = formData.get('industry');
            const email = formData.get('email');
            const phone = formData.get('phone');
            const message = formData.get('message');
            
            // Create mailto URL with prefilled content
            const subject = encodeURIComponent(`Quote Request from ${name} - ${company}`);
            const body = encodeURIComponent(`
Name: ${name}
Company: ${company}
Industry: ${industry || 'Not specified'}
Email: ${email}
Phone: ${phone || 'Not provided'}

Project Details:
${message}

---
This message was sent from the Label Nation website contact form.
            `.trim());
            
            const mailtoUrl = `mailto:contact@labelnation.com?subject=${subject}&body=${body}`;
            
            // Open mailto link
            window.location.href = mailtoUrl;
            
            // Show success feedback
            showFormFeedback('Email client opened. If no email program opened, please email us directly at contact@labelnation.com', 'success');
        });
        
        // Form validation feedback
        const requiredFields = contactForm.querySelectorAll('[required]');
        requiredFields.forEach(field => {
            field.addEventListener('blur', function() {
                validateField(this);
            });
            
            field.addEventListener('input', function() {
                if (this.classList.contains('invalid')) {
                    validateField(this);
                }
            });
        });
    }
}

// Field validation with visual feedback
function validateField(field) {
    const isValid = field.value.trim() !== '';
    const isEmail = field.type === 'email';
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!isValid || (isEmail && !emailPattern.test(field.value))) {
        field.classList.add('invalid');
        field.style.borderColor = '#ef4444';
        field.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.1)';
    } else {
        field.classList.remove('invalid');
        field.style.borderColor = '#10b981';
        field.style.boxShadow = '0 0 0 3px rgba(16, 185, 129, 0.1)';
    }
}

// Form feedback messages
function showFormFeedback(message, type) {
    const existingFeedback = document.querySelector('.form-feedback');
    if (existingFeedback) {
        existingFeedback.remove();
    }
    
    const feedback = document.createElement('div');
    feedback.className = `form-feedback ${type}`;
    feedback.textContent = message;
    feedback.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        opacity: 0;
        transform: translateX(100px);
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(feedback);
    
    setTimeout(() => {
        feedback.style.opacity = '1';
        feedback.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        feedback.style.opacity = '0';
        feedback.style.transform = 'translateX(100px)';
        setTimeout(() => feedback.remove(), 300);
    }, 5000);
}

// Subtle parallax effects for hero backgrounds
function initParallaxEffects() {
    let ticking = false;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero-background');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
        
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick);
}

// Performance optimizations and animation management
function initPerformanceOptimizations() {
    // Pause animations when tab is not visible
    document.addEventListener('visibilitychange', function() {
        const animatedElements = document.querySelectorAll('[style*="animation"]');
        
        if (document.hidden) {
            animatedElements.forEach(el => {
                el.style.animationPlayState = 'paused';
            });
        } else {
            animatedElements.forEach(el => {
                el.style.animationPlayState = 'running';
            });
        }
    });
    
    // Optimize animations for performance
    const preferredMotion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (!preferredMotion) {
        // Disable or reduce animations for users who prefer reduced motion
        document.documentElement.classList.add('reduced-motion');
    }
}

// Enhanced hover effects for feature cards
document.addEventListener('DOMContentLoaded', function() {
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Add micro-interaction when hovering
            const icon = this.querySelector('.feature-icon svg');
            if (icon) {
                icon.style.animation = 'icon-hover 0.6s ease-out';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.feature-icon svg');
            if (icon) {
                icon.style.animation = '';
            }
        });
    });
});

// Dynamic CSS injection for custom animations
function injectDynamicStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes icon-hover {
            0% { transform: scale(1) rotate(0deg); }
            50% { transform: scale(1.1) rotate(5deg); }
            100% { transform: scale(1) rotate(0deg); }
        }
        
        @keyframes selector-pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
        
        .form-feedback {
            animation: feedback-slide-in 0.3s ease-out;
        }
        
        @keyframes feedback-slide-in {
            from {
                opacity: 0;
                transform: translateX(100px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        .reduced-motion * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
        }
    `;
    document.head.appendChild(style);
}

// Initialize dynamic styles when DOM is ready
document.addEventListener('DOMContentLoaded', injectDynamicStyles);

// Smooth scrolling for internal links
document.addEventListener('click', function(e) {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').slice(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            const headerOffset = 100;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    }
});

// Counter animation for statistics (if needed)
function animateCounter(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const currentValue = Math.floor(progress * (end - start) + start);
        element.textContent = currentValue.toLocaleString();
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Initialize counters when they become visible
function initCounterAnimations() {
    const counters = document.querySelectorAll('[data-counter]');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const endValue = parseInt(element.getAttribute('data-counter'));
                animateCounter(element, 0, endValue, 2000);
                counterObserver.unobserve(element);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// Enhanced scroll effects for hero elements
function initHeroEffects() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    let ticking = false;
    
    function updateHeroEffects() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        const heroBackground = hero.querySelector('.hero-background');
        if (heroBackground) {
            heroBackground.style.transform = `translateY(${rate}px)`;
        }
        
        // Fade out hero content as user scrolls
        const heroContent = hero.querySelector('.hero-content');
        if (heroContent) {
            const opacity = Math.max(1 - (scrolled / (hero.offsetHeight * 0.8)), 0);
            heroContent.style.opacity = opacity;
        }
        
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateHeroEffects);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick);
}

// FAQ accordion functionality (if needed)
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('h3');
        const answer = item.querySelector('p');
        
        if (question && answer) {
            // Start with answers hidden
            answer.style.maxHeight = answer.scrollHeight + 'px';
            answer.style.overflow = 'hidden';
            answer.style.transition = 'max-height 0.3s ease, padding 0.3s ease';
            
            question.style.cursor = 'pointer';
            question.addEventListener('click', function() {
                const isExpanded = item.classList.contains('expanded');
                
                // Close all other items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('expanded');
                        const otherAnswer = otherItem.querySelector('p');
                        if (otherAnswer) {
                            otherAnswer.style.maxHeight = otherAnswer.scrollHeight + 'px';
                        }
                    }
                });
                
                // Toggle current item
                if (isExpanded) {
                    item.classList.remove('expanded');
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                } else {
                    item.classList.add('expanded');
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                }
            });
        }
    });
}

// Initialize hero effects
document.addEventListener('DOMContentLoaded', function() {
    initHeroEffects();
    initCounterAnimations();
    initFAQAccordion();
});

// Page transition effects
function initPageTransitions() {
    const pageLinks = document.querySelectorAll('a[href$=".html"]');
    
    pageLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.hostname === window.location.hostname) {
                e.preventDefault();
                const href = this.href;
                
                // Fade out current page
                document.body.style.opacity = '0';
                document.body.style.transition = 'opacity 0.3s ease';
                
                setTimeout(() => {
                    window.location.href = href;
                }, 300);
            }
        });
    });
    
    // Fade in new page
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.opacity = '1';
        document.body.style.transition = 'opacity 0.5s ease';
    }, 100);
}

// Advanced barcode animation for homepage
function initBarcodeAnimations() {
    const barcodeLines = document.querySelectorAll('.barcode-lines rect');
    
    if (barcodeLines.length > 0) {
        let animationIndex = 0;
        
        function animateBarcodeSequence() {
            barcodeLines.forEach((line, index) => {
                line.style.opacity = '0.3';
            });
            
            // Highlight sequence
            for (let i = 0; i < 5; i++) {
                const targetIndex = (animationIndex + i) % barcodeLines.length;
                setTimeout(() => {
                    barcodeLines[targetIndex].style.opacity = '1';
                    barcodeLines[targetIndex].style.filter = 'drop-shadow(0 0 5px currentColor)';
                }, i * 100);
            }
            
            animationIndex = (animationIndex + 1) % barcodeLines.length;
        }
        
        setInterval(animateBarcodeSequence, 2000);
    }
}

// Initialize advanced animations
document.addEventListener('DOMContentLoaded', function() {
    initPageTransitions();
    initBarcodeAnimations();
});

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Escape key to close mobile menu
    if (e.key === 'Escape') {
        const navMenu = document.querySelector('.nav-menu.active');
        if (navMenu) {
            navMenu.classList.remove('active');
            const navToggle = document.querySelector('.nav-toggle');
            if (navToggle) {
                navToggle.classList.remove('active');
                const spans = navToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        }
    }
});

// Performance monitoring and optimization
function monitorPerformance() {
    // Monitor animation performance
    let lastTime = performance.now();
    let frameCount = 0;
    
    function measureFPS() {
        const currentTime = performance.now();
        frameCount++;
        
        if (currentTime - lastTime >= 1000) {
            const fps = frameCount;
            frameCount = 0;
            lastTime = currentTime;
            
            // If FPS drops below 30, reduce animations
            if (fps < 30) {
                document.documentElement.classList.add('low-performance');
            } else {
                document.documentElement.classList.remove('low-performance');
            }
        }
        
        requestAnimationFrame(measureFPS);
    }
    
    // Start monitoring only if performance observation is available
    if ('PerformanceObserver' in window) {
        requestAnimationFrame(measureFPS);
    }
}

// Initialize performance monitoring
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(monitorPerformance, 2000); // Start after initial page load
});

// Utility functions for animation management
const AnimationUtils = {
    // Stagger animations for lists of elements
    staggerAnimation: function(elements, delay = 100, animation = 'fade-in-up') {
        elements.forEach((element, index) => {
            element.style.animationDelay = `${index * delay}ms`;
            element.classList.add(animation);
        });
    },
    
    // Check if element is in viewport
    isInViewport: function(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= window.innerHeight &&
            rect.right <= window.innerWidth
        );
    },
    
    // Throttle function for scroll events
    throttle: function(func, wait) {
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
};

// Export for potential use in other contexts
window.LabelNationApp = {
    AnimationUtils,
    initMobileNavigation,
    initScrollAnimations,
    initCompatibilityDemo,
    initContactForm
};