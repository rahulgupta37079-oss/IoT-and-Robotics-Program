// Optimized Smooth Scroll for Anchor Links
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

// FAQ Toggle Function
function toggleFAQ(button) {
    const content = button.nextElementSibling;
    const icon = button.querySelector('i');
    
    // Close all other FAQs
    document.querySelectorAll('.faq-content').forEach(faq => {
        if (faq !== content && faq.style.maxHeight) {
            faq.style.maxHeight = null;
            faq.previousElementSibling.querySelector('i').style.transform = 'rotate(0deg)';
        }
    });
    
    // Toggle current FAQ
    if (content.style.maxHeight) {
        content.style.maxHeight = null;
        icon.style.transform = 'rotate(0deg)';
    } else {
        content.style.maxHeight = content.scrollHeight + 'px';
        icon.style.transform = 'rotate(180deg)';
    }
}

// Optimized Intersection Observer for Scroll Animations
const createScrollObserver = () => {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: Stop observing after animation
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements with scroll-animate class
    document.querySelectorAll('.scroll-animate').forEach(element => {
        observer.observe(element);
    });
};

// Initialize scroll animations when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createScrollObserver);
} else {
    createScrollObserver();
}

// Navbar scroll effect (smooth header transitions)
let lastScroll = 0;
let ticking = false;

const handleScroll = () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        document.body.classList.remove('scroll-up');
        document.body.classList.remove('scroll-down');
    } else if (currentScroll > lastScroll && !document.body.classList.contains('scroll-down')) {
        document.body.classList.remove('scroll-up');
        document.body.classList.add('scroll-down');
    } else if (currentScroll < lastScroll && document.body.classList.contains('scroll-down')) {
        document.body.classList.remove('scroll-down');
        document.body.classList.add('scroll-up');
    }
    
    lastScroll = currentScroll;
    ticking = false;
};

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(handleScroll);
        ticking = true;
    }
}, { passive: true });

// Track CTA clicks for analytics
function trackEvent(eventName, properties = {}) {
    console.log('Event:', eventName, properties);
    // Integrate with analytics services here (Google Analytics, Mixpanel, etc.)
}

// Track all CTA button clicks
document.querySelectorAll('a[href*="enroll"], a[href*="wa.me"]').forEach(button => {
    button.addEventListener('click', () => {
        trackEvent('CTA_Click', {
            button_text: button.textContent.trim(),
            button_location: button.closest('section')?.id || 'unknown',
            button_url: button.href
        });
    });
});

// Optimized Image Lazy Loading
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            
            // Load image if it has data-src
            if (img.dataset.src) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            }
            
            // Add loaded class when image loads
            if (img.complete) {
                img.classList.add('loaded');
            } else {
                img.addEventListener('load', () => {
                    img.classList.add('loaded');
                });
            }
            
            imageObserver.unobserve(img);
        }
    });
}, {
    rootMargin: '50px'
});

// Observe all images
document.querySelectorAll('img').forEach(img => {
    imageObserver.observe(img);
    // Also trigger for already loaded images
    if (img.complete) {
        img.classList.add('loaded');
    }
});

// Optimized Ripple Effect for Buttons
const createRipple = (event) => {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    button.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
};

// Add ripple effect to buttons
document.querySelectorAll('button, .bg-passion-yellow, .bg-green-600, .bg-black').forEach(button => {
    button.addEventListener('click', createRipple);
});

// Countdown timer for batch start (10th November)
const updateCountdown = () => {
    const batchStartDate = new Date('2024-11-10T00:00:00').getTime();
    const now = new Date().getTime();
    const distance = batchStartDate - now;
    
    if (distance < 0) {
        return; // Batch has started
    }
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    // You can add a countdown display element and update it here
    // console.log(`Batch starts in: ${days}d ${hours}h ${minutes}m ${seconds}s`);
};

// Update countdown every 60 seconds (less frequent for better performance)
setInterval(updateCountdown, 60000);
updateCountdown(); // Initial call

// Console welcome message
console.log('%c🚀 Welcome to PassionBots! 🤖', 'color: #FFD700; font-size: 20px; font-weight: bold;');
console.log('%cBuilding Future Engineers', 'color: #FFD700; font-size: 14px;');
console.log('%cInterested in joining? Visit: https://www.passionbots.in', 'color: #000000; font-size: 12px;');

// Performance monitoring
window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`Page loaded in ${Math.round(loadTime)}ms`);
    trackEvent('Page_Load', { load_time: Math.round(loadTime) });
    
    // Report Web Vitals if available
    if ('web-vital' in window) {
        // You can integrate with web-vitals library here
    }
});

// Prevent default form submission (if forms are added later)
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        trackEvent('Form_Submit', { form_id: form.id });
    });
});

// Copy to clipboard function (utility)
const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
        console.log('Copied to clipboard:', text);
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
};

// Debounce function for performance
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Throttle function for performance
const throttle = (func, limit) => {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
};

// Optimize scroll performance with throttle
const optimizedScroll = throttle(() => {
    // Additional scroll handlers can go here
}, 100);

window.addEventListener('scroll', optimizedScroll, { passive: true });

// Add GPU acceleration hint to animated elements
document.querySelectorAll('.animate-float, .animate-pulse, .tech-grid, .gradient-overlay').forEach(element => {
    element.classList.add('gpu-accelerated');
});

// Preload critical resources
const preloadResource = (url, type) => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = type;
    link.href = url;
    document.head.appendChild(link);
};

// Initialize everything when DOM is ready
const init = () => {
    console.log('PassionBots Landing Page initialized');
    updateCountdown();
    
    // Add smooth reveal to sections as they come into view
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.style.setProperty('--section-index', index);
    });
};

// Run initialization
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Export functions for potential external use
window.PassionBots = {
    trackEvent,
    copyToClipboard,
    debounce,
    throttle
};

// Accordion Toggle Function for Syllabus Modules
function toggleAccordion(event) {
    const button = event.currentTarget;
    const content = button.nextElementSibling;
    const icon = button.querySelector('i.fa-chevron-down');
    const accordion = button.closest('.module-accordion');
    
    // Close all other accordions
    document.querySelectorAll('.module-accordion .accordion-content').forEach(item => {
        if (item !== content && !item.classList.contains('hidden')) {
            item.classList.add('hidden');
            const otherIcon = item.previousElementSibling.querySelector('i.fa-chevron-down');
            if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
            item.closest('.module-accordion').classList.remove('ring-2', 'ring-passion-yellow');
        }
    });
    
    // Toggle current accordion
    if (content.classList.contains('hidden')) {
        content.classList.remove('hidden');
        icon.style.transform = 'rotate(180deg)';
        accordion.classList.add('ring-2', 'ring-passion-yellow');
        // Scroll into view smoothly
        setTimeout(() => {
            accordion.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
    } else {
        content.classList.add('hidden');
        icon.style.transform = 'rotate(0deg)';
        accordion.classList.remove('ring-2', 'ring-passion-yellow');
    }
}

// Enrollment Form Modal Functions
function openEnrollmentModal(courseType = '') {
    const modal = document.getElementById('enrollment-modal');
    if (!modal) return;
    
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    
    // Pre-select course type if provided
    if (courseType) {
        const select = document.querySelector('select[name="course_type"]');
        if (select) select.value = courseType;
    }
    
    document.body.style.overflow = 'hidden';
    
    // Track modal open
    trackEvent('Enrollment_Modal_Opened', { course_type: courseType });
}

function closeEnrollmentModal() {
    const modal = document.getElementById('enrollment-modal');
    if (!modal) return;
    
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = 'auto';
    
    // Reset form and message
    const form = document.getElementById('enrollment-form');
    const messageDiv = document.getElementById('form-message');
    if (form) form.reset();
    if (messageDiv) messageDiv.classList.add('hidden');
}

// Handle enrollment form submission
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('enrollment-form');
    if (!form) return;
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        // Show loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Submitting...';
        submitBtn.disabled = true;
        
        try {
            const response = await fetch('/api/enroll', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            
            const result = await response.json();
            const messageDiv = document.getElementById('form-message');
            
            if (result.success) {
                // Show success message
                messageDiv.className = 'block mt-4 p-4 rounded-lg bg-green-100 text-green-800 font-semibold';
                messageDiv.innerHTML = '<i class="fas fa-check-circle mr-2"></i>' + result.message;
                
                // Track successful enrollment
                trackEvent('Enrollment_Submitted', {
                    course_type: data.course_type,
                    enrollment_id: result.enrollment_id
                });
                
                // Reset form
                form.reset();
                
                // Redirect to WhatsApp after 2 seconds
                setTimeout(() => {
                    const courseName = data.course_type === 'premium' ? 'Premium Kit (₹14,999)' : 'Learning-Only (₹7,999)';
                    const whatsappMsg = encodeURIComponent(
                        `Hi! I just enrolled in the PassionBots IoT & Robotics Internship - ${courseName} program. ` +
                        `My enrollment ID is ${result.enrollment_id}. ` +
                        `Name: ${data.name}. ` +
                        `Looking forward to starting on 10th November!`
                    );
                    window.open(`https://wa.me/919137361474?text=${whatsappMsg}`, '_blank');
                    closeEnrollmentModal();
                }, 2000);
                
            } else {
                // Show error message
                messageDiv.className = 'block mt-4 p-4 rounded-lg bg-red-100 text-red-800 font-semibold';
                messageDiv.innerHTML = '<i class="fas fa-exclamation-circle mr-2"></i>' + result.message;
            }
            
        } catch (error) {
            console.error('Enrollment error:', error);
            const messageDiv = document.getElementById('form-message');
            messageDiv.className = 'block mt-4 p-4 rounded-lg bg-red-100 text-red-800 font-semibold';
            messageDiv.innerHTML = '<i class="fas fa-exclamation-circle mr-2"></i>Network error. Please try again.';
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
});

// Close modal on ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeEnrollmentModal();
    }
});

// Close modal on overlay click
document.addEventListener('click', (e) => {
    const modal = document.getElementById('enrollment-modal');
    if (e.target === modal) {
        closeEnrollmentModal();
    }
});
