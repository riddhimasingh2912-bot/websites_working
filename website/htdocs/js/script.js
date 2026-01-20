// ==========================================
// PREMIUM CLOUDERA LABS WEBSITE - JAVASCRIPT
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ==========================================
    // PRELOADER
    // ==========================================
    
    const preloader = document.getElementById('preloader');
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 1000);
    });
    
    // ==========================================
    // NAVIGATION
    // ==========================================
    
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Update scroll indicator
        updateScrollProgress();
        
        // Show/hide scroll to top button
        const scrollTop = document.getElementById('scrollTop');
        if (window.scrollY > 500) {
            scrollTop.classList.add('active');
        } else {
            scrollTop.classList.remove('active');
        }
    });
    
    // Hamburger menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            if (href.startsWith('#')) {
                e.preventDefault();
                
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    const navHeight = navbar.offsetHeight;
                    const targetPosition = targetSection.offsetTop - navHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                    
                    // Update active link
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        });
    });
    
    // Update active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveNavLink() {
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNavLink);
    
    // ==========================================
    // HERO STATS COUNTER
    // ==========================================
    
    const statNumbers = document.querySelectorAll('.stat-number');
    let hasAnimated = false;
    
    function animateCounter(element, target) {
        let current = 0;
        const increment = target / 100;
        const duration = 2000;
        const stepTime = duration / 100;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, stepTime);
    }
    
    function checkStatsInView() {
        if (hasAnimated) return;
        
        const heroSection = document.querySelector('.hero');
        const rect = heroSection.getBoundingClientRect();
        
        if (rect.top < window.innerHeight && rect.bottom >= 0) {
            hasAnimated = true;
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                animateCounter(stat, target);
            });
        }
    }
    
    window.addEventListener('scroll', checkStatsInView);
    checkStatsInView();
    
    // ==========================================
    // TESTIMONIALS SLIDER
    // ==========================================
    
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const sliderDots = document.getElementById('sliderDots');
    
    let currentSlide = 0;
    const totalSlides = testimonialCards.length;
    
    // Create dots
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.className = 'slider-dot';
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        sliderDots.appendChild(dot);
    }
    
    const dots = document.querySelectorAll('.slider-dot');
    
    function goToSlide(index) {
        // Remove active class from current
        testimonialCards[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');
        
        // Update index
        currentSlide = index;
        
        // Add active class to new
        testimonialCards[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }
    
    function nextSlide() {
        const next = (currentSlide + 1) % totalSlides;
        goToSlide(next);
    }
    
    function prevSlide() {
        const prev = (currentSlide - 1 + totalSlides) % totalSlides;
        goToSlide(prev);
    }
    
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    
    // Auto-advance slides
    let autoSlide = setInterval(nextSlide, 5000);
    
    // Pause auto-advance on hover
    const testimonialSlider = document.querySelector('.testimonials-slider');
    testimonialSlider.addEventListener('mouseenter', () => {
        clearInterval(autoSlide);
    });
    
    testimonialSlider.addEventListener('mouseleave', () => {
        autoSlide = setInterval(nextSlide, 5000);
    });
    
    // ==========================================
    // CONTACT FORM
    // ==========================================
    
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Simulate form submission
        console.log('Form submitted:', data);
        
        // Show success message
        contactForm.style.display = 'none';
        formSuccess.classList.add('active');
        
        // Reset form after 5 seconds
        setTimeout(() => {
            contactForm.style.display = 'block';
            formSuccess.classList.remove('active');
            contactForm.reset();
        }, 5000);
        
        // In production, you would send this to a server
        // Example:
        // try {
        //     const response = await fetch('/api/contact', {
        //         method: 'POST',
        //         headers: { 'Content-Type': 'application/json' },
        //         body: JSON.stringify(data)
        //     });
        //     
        //     if (response.ok) {
        //         // Show success message
        //     }
        // } catch (error) {
        //     console.error('Error:', error);
        // }
    });
    
    // ==========================================
    // CHATBOT
    // ==========================================
    
    const chatbot = document.getElementById('chatbot');
    const chatbotToggle = document.getElementById('chatbotToggle');
    const minimizeChat = document.getElementById('minimizeChat');
    const chatbotBody = document.getElementById('chatbotBody');
    const chatInput = document.getElementById('chatInput');
    const sendMessage = document.getElementById('sendMessage');
    const quickReplies = document.querySelectorAll('.quick-reply');
    
    // Toggle chatbot
    chatbotToggle.addEventListener('click', () => {
        chatbot.classList.toggle('active');
        if (chatbot.classList.contains('active')) {
            chatInput.focus();
            // Remove notification badge
            const badge = document.querySelector('.chatbot-badge');
            if (badge) badge.style.display = 'none';
        }
    });
    
    minimizeChat.addEventListener('click', () => {
        chatbot.classList.remove('active');
    });
    
    // Handle quick replies
    quickReplies.forEach(reply => {
        reply.addEventListener('click', () => {
            const message = reply.getAttribute('data-message');
            sendUserMessage(message);
        });
    });
    
    // Send message on button click
    sendMessage.addEventListener('click', () => {
        const message = chatInput.value.trim();
        if (message) {
            sendUserMessage(message);
            chatInput.value = '';
        }
    });
    
    // Send message on Enter key
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const message = chatInput.value.trim();
            if (message) {
                sendUserMessage(message);
                chatInput.value = '';
            }
        }
    });
    
    function sendUserMessage(message) {
        // Add user message
        addMessage(message, 'user');
        
        // Scroll to bottom
        chatbotBody.scrollTop = chatbotBody.scrollHeight;
        
        // Simulate bot response
        setTimeout(() => {
            const response = getBotResponse(message.toLowerCase());
            addMessage(response, 'bot');
            chatbotBody.scrollTop = chatbotBody.scrollHeight;
        }, 1000);
    }
    
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${sender}`;
        
        if (sender === 'bot') {
            messageDiv.innerHTML = `
                <div class="message-avatar">
                    <i class="fas fa-robot"></i>
                </div>
                <div class="message-content">
                    <p>${text}</p>
                </div>
            `;
        } else {
            messageDiv.innerHTML = `
                <div class="message-avatar">
                    <i class="fas fa-user"></i>
                </div>
                <div class="message-content">
                    <p>${text}</p>
                </div>
            `;
        }
        
        chatbotBody.appendChild(messageDiv);
    }
    
    function getBotResponse(message) {
        // Simple chatbot responses
        const responses = {
            'course': 'We offer comprehensive Immersive Curriculum Tracks in Cloud Computing & DevOps, AI Foundamentals, Internship Programs, Industrial Training and Data Engineering. Check our home page for complete details!',
            'fees': 'Our course fees vary depending on the program. For detailed pricing information, please call our official number +91 7079316656. Our team will provide complete fee structure and payment options.',
            'enroll': 'Enrollment is simple! Just fill out the contact form with your details and preferred course, or call us at +91 7079316656. Our team will guide you through the admission process.',
            'duration': 'Course durations range from 8 to 20 weeks depending on the program. All courses include hands-on projects, mentorship, and career support.',
            'placement': 'We offer comprehensive placement support including resume building, interview preparation, portfolio design, and direct connections with hiring companies.',
            'default': 'Thanks for your question! For detailed information, please contact us at support@clouderalabs.com or call +91 7079316656. Our team is ready to help you!'
        };
        
        // Check for keywords
        if (message.includes('course') || message.includes('program') || message.includes('training')) {
            return responses.course;
        } else if (message.includes('fee') || message.includes('price') || message.includes('cost')) {
            return responses.fees;
        } else if (message.includes('enroll') || message.includes('join') || message.includes('admission')) {
            return responses.enroll;
        } else if (message.includes('duration') || message.includes('time') || message.includes('long')) {
            return responses.duration;
        } else if (message.includes('placement') || message.includes('job') || message.includes('career')) {
            return responses.placement;
        } else {
            return responses.default;
        }
    }
    
    // ==========================================
    // SCROLL TO TOP
    // ==========================================
    
    const scrollTopBtn = document.getElementById('scrollTop');
    
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // ==========================================
    // SCROLL ANIMATIONS
    // ==========================================
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements
    const animateElements = document.querySelectorAll('.course-card, .service-card, .feature-item');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // ==========================================
    // SCROLL PROGRESS INDICATOR
    // ==========================================
    
    function updateScrollProgress() {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        
        // You can add a progress bar if needed
        // progressBar.style.width = scrolled + '%';
    }
    
    // ==========================================
    // FORM VALIDATION
    // ==========================================
    
    const formInputs = document.querySelectorAll('.contact-form input, .contact-form textarea, .contact-form select');
    
    formInputs.forEach(input => {
        input.addEventListener('blur', () => {
            validateInput(input);
        });
        
        input.addEventListener('input', () => {
            if (input.classList.contains('error')) {
                validateInput(input);
            }
        });
    });
    
    function validateInput(input) {
        const value = input.value.trim();
        
        if (input.hasAttribute('required') && !value) {
            setError(input, 'This field is required');
            return false;
        }
        
        if (input.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                setError(input, 'Please enter a valid email address');
                return false;
            }
        }
        
        if (input.type === 'tel' && value) {
            const phoneRegex = /^[0-9]{10}$/;
            if (!phoneRegex.test(value.replace(/\s/g, ''))) {
                setError(input, 'Please enter a valid 10-digit phone number');
                return false;
            }
        }
        
        setSuccess(input);
        return true;
    }
    
    function setError(input, message) {
        const formGroup = input.closest('.form-group');
        input.classList.add('error');
        input.classList.remove('success');
        
        // Remove existing error message
        const existingError = formGroup.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // Add new error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.color = '#e74c3c';
        errorDiv.style.fontSize = '0.875rem';
        errorDiv.style.marginTop = '0.5rem';
        errorDiv.textContent = message;
        formGroup.appendChild(errorDiv);
    }
    
    function setSuccess(input) {
        const formGroup = input.closest('.form-group');
        input.classList.remove('error');
        input.classList.add('success');
        
        const existingError = formGroup.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
    }
    
    // ==========================================
    // COURSE CARD INTERACTIONS
    // ==========================================
    
    const courseCards = document.querySelectorAll('.course-card');
    
    courseCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
    
    // ==========================================
    // LAZY LOADING IMAGES
    // ==========================================
    
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
    
    // ==========================================
    // UTILITY FUNCTIONS
    // ==========================================
    
    // Debounce function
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
    
    // Throttle function
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
    
    // Apply throttle to scroll events
    window.addEventListener('scroll', throttle(updateActiveNavLink, 100));
    
    // ==========================================
    // CONSOLE MESSAGE
    // ==========================================
    
    console.log('%c🚀 Cloudera Labs - Premium Website', 'font-size: 20px; font-weight: bold; color: #6366f1;');
    console.log('%cBuilt with ❤️ by AI - One of the best websites ever created!', 'font-size: 14px; color: #f59e0b;');
    console.log('%c💼 Looking for top tech talent? Contact us at support@clouderalabs.com', 'font-size: 12px; color: #43e97b;');
    
});

// ==========================================
// SERVICE WORKER (Optional - for PWA)
// ==========================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // navigator.registerServiceWorker('/sw.js')
        //     .then(registration => console.log('SW registered:', registration))
        //     .catch(error => console.log('SW registration failed:', error));
    });
}
