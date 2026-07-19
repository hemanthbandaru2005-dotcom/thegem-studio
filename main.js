/* ============================================================
   THE GEM PHOTOGRAPHY STUDIO — Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ======================== ACTIVE NAV LINK ========================
    function updateActiveNavLink() {
        const path = window.location.pathname;
        const filename = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
        
        const navLinks = document.querySelectorAll('.nav-link, .mobile-link');
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === filename) {
                link.classList.add('active');
            }
        });
    }
    updateActiveNavLink();

    // ======================== NAVBAR SCROLL ========================
    const navbar = document.getElementById('main-nav');
    const backToTopBtn = document.getElementById('back-to-top');

    function handleScroll() {
        const scrollY = window.scrollY;
        const path = window.location.pathname;
        const filename = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
        const isHomepage = filename === 'index.html' || filename === '';

        // Navbar background on scroll
        if (navbar) {
            if (isHomepage) {
                if (scrollY > 80) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            } else {
                navbar.classList.add('scrolled');
            }
        }

        // Back to top button
        if (backToTopBtn) {
            if (scrollY > 500) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        }
    }

    if (navbar) {
        window.addEventListener('scroll', handleScroll);
        // Initial call
        handleScroll();
    }

    // ======================== MOBILE MENU ========================
    const hamburgerBtn = document.getElementById('nav-hamburger');
    const mobileMenu = document.getElementById('mobile-menu');

    if (hamburgerBtn && mobileMenu) {
        hamburgerBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
        });

        // Close mobile menu on link click
        document.querySelectorAll('.mobile-link').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
            });
        });
    }

    // ======================== SMOOTH SCROLL ========================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId && targetId !== '#') {
                const target = document.querySelector(targetId);
                if (target) {
                    e.preventDefault();
                    const offset = 70;
                    const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // ======================== BACK TO TOP ========================
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ======================== TESTIMONIALS SLIDER ========================
    const testimonials = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    
    if (testimonials.length > 0 && dots.length > 0) {
        let currentSlide = 0;
        let autoSlideInterval;

        function showSlide(index) {
            testimonials.forEach(card => card.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            testimonials[index].classList.add('active');
            dots[index].classList.add('active');
            currentSlide = index;
        }

        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                const slideIndex = parseInt(dot.getAttribute('data-slide'));
                showSlide(slideIndex);
                resetAutoSlide();
            });
        });

        function autoSlide() {
            autoSlideInterval = setInterval(() => {
                let nextSlide = (currentSlide + 1) % testimonials.length;
                showSlide(nextSlide);
            }, 5000);
        }

        function resetAutoSlide() {
            clearInterval(autoSlideInterval);
            autoSlide();
        }

        autoSlide();
    }

    // ======================== COUNTER ANIMATION ========================
    const specNumbers = document.querySelectorAll('.spec-number');
    let countersAnimated = false;

    function animateCounters() {
        if (countersAnimated) return;

        const specsSection = document.getElementById('specs');
        if (!specsSection) return;
        
        const rect = specsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            countersAnimated = true;

            specNumbers.forEach(num => {
                const target = parseInt(num.getAttribute('data-target'));
                const duration = 2000;
                const startTime = performance.now();

                function updateCounter(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);

                    // Easing function (ease-out-quart)
                    const eased = 1 - Math.pow(1 - progress, 4);
                    const current = Math.round(eased * target);

                    num.textContent = current;

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        num.textContent = target;
                    }
                }

                requestAnimationFrame(updateCounter);
            });
        }
    }

    if (specNumbers.length > 0) {
        window.addEventListener('scroll', animateCounters);
        // Initial check in case it's in view on load
        animateCounters();
    }

    // ======================== SCROLL REVEAL ========================
    function addRevealClasses() {
        const aboutHeader = document.querySelector('.about-header');
        const aboutDesc = document.querySelector('.about-description');
        const serviceCards = document.querySelectorAll('.service-card');
        const portfolioTitle = document.querySelector('.portfolio-title');
        const portfolioItems = document.querySelectorAll('.portfolio-item');
        const specItems = document.querySelectorAll('.spec-item');
        const journalCards = document.querySelectorAll('.journal-card');
        const journalsTitle = document.querySelector('.journals-section .section-title');
        const testimonialSection = document.querySelector('.testimonials-section .section-title');
        const contactSection = document.querySelector('.contact-section .section-title');

        if (aboutHeader) aboutHeader.classList.add('reveal');
        if (aboutDesc) aboutDesc.classList.add('reveal');
        if (portfolioTitle) portfolioTitle.classList.add('reveal');
        if (journalsTitle) journalsTitle.classList.add('reveal');
        if (testimonialSection) testimonialSection.classList.add('reveal');
        if (contactSection) contactSection.classList.add('reveal');

        serviceCards.forEach((card, i) => {
            card.classList.add('reveal');
            card.style.transitionDelay = `${i * 0.12}s`;
        });

        portfolioItems.forEach((item, i) => {
            item.classList.add('reveal');
            item.style.transitionDelay = `${i * 0.15}s`;
        });

        specItems.forEach((item, i) => {
            item.classList.add('reveal');
            item.style.transitionDelay = `${i * 0.1}s`;
        });

        journalCards.forEach((card, i) => {
            card.classList.add('reveal');
            card.style.transitionDelay = `${i * 0.12}s`;
        });
    }

    addRevealClasses();

    function checkReveal() {
        const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
        const path = window.location.pathname;
        const filename = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
        const isHomepage = filename === 'index.html' || filename === '';

        if (!isHomepage) {
            // Instantly reveal all elements on subpages to prevent scroll-threshold lock
            reveals.forEach(el => el.classList.add('revealed'));
            return;
        }

        const windowHeight = window.innerHeight;
        const scrolledToBottom = (window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 50;

        reveals.forEach(el => {
            const rect = el.getBoundingClientRect();

            if (rect.top < windowHeight - 80 || scrolledToBottom) {
                el.classList.add('revealed');
            }
        });
    }

    window.addEventListener('scroll', checkReveal);
    // Add a tiny timeout to let the DOM settle and render, then check/reveal
    setTimeout(checkReveal, 50);

    // ======================== VIDEO BACKGROUND FALLBACK ========================
    const heroVideo = document.getElementById('hero-video');

    if (heroVideo) {
        if (!heroVideo.querySelector('source') || heroVideo.querySelector('source').getAttribute('src') === '') {
            heroVideo.style.display = 'none';
        }

        heroVideo.addEventListener('error', () => {
            heroVideo.style.display = 'none';
        });
    }

    // ======================== FORM HANDLING ========================
    const contactForm = document.getElementById('contact-form');
    const newsletterForm = document.getElementById('newsletter-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const submitBtn = document.getElementById('form-submit');
            const originalText = submitBtn.textContent;

            submitBtn.textContent = 'SENDING...';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.textContent = 'MESSAGE SENT ✓';
                submitBtn.style.background = '#2ecc71';
                submitBtn.style.borderColor = '#2ecc71';
                submitBtn.style.color = '#fff';

                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.style.background = '';
                    submitBtn.style.borderColor = '';
                    submitBtn.style.color = '';
                    submitBtn.disabled = false;
                    contactForm.reset();
                }, 2500);
            }, 1500);
        });
    }

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = document.getElementById('newsletter-email');
            const originalPlaceholder = input.placeholder;

            input.value = '';
            input.placeholder = 'Subscribed! ✓';

            setTimeout(() => {
                input.placeholder = originalPlaceholder;
            }, 2500);
        });
    }

    // ======================== PARALLAX EFFECT ========================
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const heroContent = document.querySelector('.hero-content');

        if (heroContent && scrollY < window.innerHeight) {
            heroContent.style.transform = `translateY(${scrollY * 0.3}px)`;
            heroContent.style.opacity = 1 - (scrollY / window.innerHeight);
        }
    });

    // ======================== PORTFOLIO HOVER EFFECT ========================
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    if (portfolioItems.length > 0) {
        portfolioItems.forEach(item => {
            item.addEventListener('mouseenter', function () {
                portfolioItems.forEach(other => {
                    if (other !== this) {
                        other.style.opacity = '0.5';
                        other.style.transform = 'scale(0.98)';
                    }
                });
            });

            item.addEventListener('mouseleave', function () {
                portfolioItems.forEach(other => {
                    other.style.opacity = '1';
                    other.style.transform = 'scale(1)';
                });
            });
        });
    }

    // ======================== SERVICE CARD TILT ========================
    const serviceCards = document.querySelectorAll('.service-card');

    if (serviceCards.length > 0) {
        serviceCards.forEach(card => {
            card.addEventListener('mousemove', function (e) {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const tiltX = (y - centerY) / centerY * 3;
                const tiltY = (centerX - x) / centerX * 3;

                card.style.transform = `translateY(-8px) perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
            });

            card.style.transform = 'translateY(0) perspective(1000px) rotateX(0) rotateY(0)';
        });
    }

    // ======================== CURSOR GLOW EFFECT ON HERO ========================
    const heroSection = document.querySelector('.hero-section');

    if (heroSection) {
        heroSection.addEventListener('mousemove', (e) => {
            const x = e.clientX;
            const y = e.clientY;
            heroSection.style.setProperty('--cursor-x', `${x}px`);
            heroSection.style.setProperty('--cursor-y', `${y}px`);
        });
    }
});
