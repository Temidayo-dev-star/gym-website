document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = mobileMenuBtn.querySelector('i');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        if (mobileMenu.classList.contains('hidden')) {
            menuIcon.classList.remove('fa-xmark');
            menuIcon.classList.add('fa-bars');
        } else {
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-xmark');
        }
    });

    // Close mobile menu when clicking a link
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            menuIcon.classList.remove('fa-xmark');
            menuIcon.classList.add('fa-bars');
        });
    });

    // 2. Sticky Navbar on Scroll
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('bg-aura-surface', 'shadow-lg', 'py-2');
            navbar.classList.remove('py-4');
        } else {
            navbar.classList.remove('bg-aura-surface', 'shadow-lg', 'py-2');
            navbar.classList.add('py-4');
        }
    });

    // 3. Scroll Animations (Intersection Observer)
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: Stop observing once animated
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animateElements.forEach(el => {
        scrollObserver.observe(el);
    });

    // 4. Testimonials Slider
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const indicators = document.querySelectorAll('.indicator');
    
    let currentSlide = 0;
    const maxSlide = slides.length - 1;
    let autoSlideInterval;

    const updateSlider = (index) => {
        slides.forEach((slide, i) => {
            if (i === index) {
                slide.classList.remove('opacity-0', 'translate-x-full', '-translate-x-full');
                slide.classList.add('opacity-100', 'translate-x-0', 'z-10');
            } else if (i < index) {
                slide.classList.remove('opacity-100', 'translate-x-0', 'translate-x-full', 'z-10');
                slide.classList.add('opacity-0', '-translate-x-full', 'z-0');
            } else {
                slide.classList.remove('opacity-100', 'translate-x-0', '-translate-x-full', 'z-10');
                slide.classList.add('opacity-0', 'translate-x-full', 'z-0');
            }
        });

        indicators.forEach((indicator, i) => {
            if (i === index) {
                indicator.classList.remove('bg-gray-600', 'w-2', 'h-2');
                indicator.classList.add('bg-aura-primary', 'w-3', 'h-3');
            } else {
                indicator.classList.remove('bg-aura-primary', 'w-3', 'h-3');
                indicator.classList.add('bg-gray-600', 'w-2', 'h-2');
            }
        });
    };

    const nextSlide = () => {
        currentSlide = currentSlide === maxSlide ? 0 : currentSlide + 1;
        updateSlider(currentSlide);
    };

    const prevSlide = () => {
        currentSlide = currentSlide === 0 ? maxSlide : currentSlide - 1;
        updateSlider(currentSlide);
    };

    const resetAutoSlide = () => {
        clearInterval(autoSlideInterval);
        autoSlideInterval = setInterval(nextSlide, 5000);
    };

    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetAutoSlide();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetAutoSlide();
    });

    indicators.forEach((indicator, i) => {
        indicator.addEventListener('click', () => {
            currentSlide = i;
            updateSlider(currentSlide);
            resetAutoSlide();
        });
    });

    // Start auto slide
    autoSlideInterval = setInterval(nextSlide, 5000);

    // 5. Form Validation
    const form = document.getElementById('newsletter-form');
    const emailInput = document.getElementById('email-input');
    const formMessage = document.getElementById('form-message');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = emailInput.value.trim();
        
        // Simple regex for email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (emailPattern.test(email)) {
            // Success
            formMessage.textContent = 'Thanks for subscribing! Check your email soon.';
            formMessage.classList.remove('hidden', 'text-red-500');
            formMessage.classList.add('text-aura-primary', 'block');
            emailInput.value = '';
            
            setTimeout(() => {
                formMessage.classList.add('hidden');
                formMessage.classList.remove('block');
            }, 5000);
        } else {
            // Error
            formMessage.textContent = 'Please enter a valid email address.';
            formMessage.classList.remove('hidden', 'text-aura-primary');
            formMessage.classList.add('text-red-500', 'block');
        }
    });
});
