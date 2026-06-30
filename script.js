document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // MOBILE NAVIGATION
    // ==========================================================================
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.classList.toggle('overflow-hidden');
    };

    const closeMenu = () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.classList.remove('overflow-hidden');
    };

    if (menuToggle) {
        menuToggle.addEventListener('click', toggleMenu);
    }

    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close menu when resizing beyond mobile width
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    });

    // ==========================================================================
    // STICKY HEADER & ACTIVE NAV LINKS ON SCROLL
    // ==========================================================================
    const header = document.querySelector('.header');
    const sections = document.querySelectorAll('section');

    const handleScroll = () => {
        // Sticky header background
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active nav links
        let currentSectionId = 'home';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger on load

    // ==========================================================================
    // SCROLL ANIMATIONS (FADE IN UP)
    // ==========================================================================
    const animatedElements = document.querySelectorAll('.fade-in-up');
    
    const animationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => {
        animationObserver.observe(el);
    });

    // ==========================================================================
    // SKILLS INTERACTIVE FILTER
    // ==========================================================================
    const tabBtns = document.querySelectorAll('.tab-btn');
    const skillCards = document.querySelectorAll('.skill-item-card');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button state
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterTarget = btn.getAttribute('data-target');

            skillCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                // Reset styles
                card.style.display = 'flex';
                card.style.opacity = '1';
                card.style.transform = 'scale(1)';

                if (filterTarget !== 'all' && cardCategory !== filterTarget) {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.85)';
                    // Delay setting display none to allow fade transition
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 200);
                }
            });
        });
    });

    // ==========================================================================
    // TESTIMONIALS SLIDER
    // ==========================================================================
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.slider-dots .dot');
    const prevBtn = document.getElementById('slider-prev-btn');
    const nextBtn = document.getElementById('slider-next-btn');
    let currentSlide = 0;
    let autoPlayInterval;

    const showSlide = (index) => {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        currentSlide = (index + slides.length) % slides.length;
        
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    };

    const nextSlide = () => {
        showSlide(currentSlide + 1);
    };

    const prevSlide = () => {
        showSlide(currentSlide - 1);
    };

    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoPlay();
        });

        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoPlay();
        });
    }

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const index = parseInt(dot.getAttribute('data-index'));
            showSlide(index);
            resetAutoPlay();
        });
    });

    const startAutoPlay = () => {
        autoPlayInterval = setInterval(nextSlide, 8000); // 8 seconds per slide
    };

    const resetAutoPlay = () => {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    };

    // Initialize Testimonial Slider Autoplay
    if (slides.length > 0) {
        startAutoPlay();
    }

    // ==========================================================================
    // CONTACT FORM VALIDATION & SUBMISSION
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('.btn-submit');
            const submitBtnText = submitBtn.querySelector('span');
            const originalText = submitBtnText.textContent;
            
            // Show loading state
            submitBtn.disabled = true;
            submitBtnText.textContent = 'Sending...';
            formFeedback.className = 'form-feedback';
            formFeedback.textContent = '';

            // Simulate API Call
            setTimeout(() => {
                const name = document.getElementById('name').value.trim();
                const email = document.getElementById('email').value.trim();
                const subject = document.getElementById('subject').value.trim();
                const message = document.getElementById('message').value.trim();

                if (!name || !email || !subject || !message) {
                    formFeedback.classList.add('error');
                    formFeedback.textContent = 'All fields are required. Please try again.';
                    submitBtn.disabled = false;
                    submitBtnText.textContent = originalText;
                    return;
                }

                // Success
                formFeedback.classList.add('success');
                formFeedback.textContent = `Thank you, ${name}! Your message has been sent successfully.`;
                
                // Reset form
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtnText.textContent = originalText;

                // Clear success message after 5 seconds
                setTimeout(() => {
                    formFeedback.style.transition = 'opacity 0.5s ease';
                    formFeedback.style.opacity = '0';
                    setTimeout(() => {
                        formFeedback.textContent = '';
                        formFeedback.style.opacity = '1';
                    }, 500);
                }, 5000);

            }, 1500);
        });
    }
});
