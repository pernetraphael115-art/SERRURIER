/* ================================================
   System Dépannage Serrurerie — JavaScript
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    lucide.createIcons();

    // ============================================
    // HEADER — Scroll effect & active link
    // ============================================
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.header__link');

    function handleScroll() {
        // Header background
        if (window.scrollY > 60) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active nav link
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // ============================================
    // MOBILE BURGER MENU
    // ============================================
    const burgerBtn = document.getElementById('burgerBtn');
    const mainNav = document.getElementById('mainNav');

    burgerBtn.addEventListener('click', () => {
        burgerBtn.classList.toggle('open');
        mainNav.classList.toggle('open');
    });

    // Close menu on link click
    mainNav.querySelectorAll('.header__link').forEach(link => {
        link.addEventListener('click', () => {
            burgerBtn.classList.remove('open');
            mainNav.classList.remove('open');
        });
    });

    // ============================================
    // SCROLL REVEAL ANIMATIONS
    // ============================================
    const revealElements = document.querySelectorAll(
        '.service-card, .realisation-card, .avis-card, .localisation__item, .contact__guarantee, .section-header'
    );

    revealElements.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));

    // Staggered reveal for grids
    document.querySelectorAll('.services__grid, .realisations__grid').forEach(grid => {
        const children = grid.children;
        Array.from(children).forEach((child, i) => {
            child.style.transitionDelay = `${i * 0.1}s`;
        });
    });

    // ============================================
    // AVIS CAROUSEL
    // ============================================
    const track = document.querySelector('.avis__track');
    const cards = document.querySelectorAll('.avis-card');
    const prevBtn = document.getElementById('avisPrev');
    const nextBtn = document.getElementById('avisNext');
    const dotsContainer = document.getElementById('avisDots');
    let currentSlide = 0;
    let cardsPerView = 3;

    function getCardsPerView() {
        if (window.innerWidth <= 768) return 1;
        if (window.innerWidth <= 1024) return 2;
        return 3;
    }

    function getTotalSlides() {
        return Math.max(0, cards.length - cardsPerView);
    }

    function updateCarousel() {
        cardsPerView = getCardsPerView();
        const totalSlides = getTotalSlides();
        if (currentSlide > totalSlides) currentSlide = totalSlides;

        // Calculate actual width including gap
        const gap = 24;
        const trackRect = track.parentElement.getBoundingClientRect();
        const containerWidth = trackRect.width;
        const cardWidth = (containerWidth - gap * (cardsPerView - 1)) / cardsPerView;
        const slideOffset = currentSlide * (cardWidth + gap);
        track.style.transform = `translateX(-${slideOffset}px)`;

        // Update dots
        dotsContainer.innerHTML = '';
        for (let i = 0; i <= totalSlides; i++) {
            const dot = document.createElement('div');
            dot.className = `avis__dot${i === currentSlide ? ' active' : ''}`;
            dot.addEventListener('click', () => {
                currentSlide = i;
                updateCarousel();
            });
            dotsContainer.appendChild(dot);
        }
    }

    prevBtn.addEventListener('click', () => {
        if (currentSlide > 0) {
            currentSlide--;
            updateCarousel();
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentSlide < getTotalSlides()) {
            currentSlide++;
            updateCarousel();
        }
    });

    window.addEventListener('resize', () => updateCarousel());
    updateCarousel();

    // Auto-play carousel
    let autoPlay = setInterval(() => {
        if (currentSlide < getTotalSlides()) {
            currentSlide++;
        } else {
            currentSlide = 0;
        }
        updateCarousel();
    }, 5000);

    // Pause on hover
    document.querySelector('.avis__carousel').addEventListener('mouseenter', () => {
        clearInterval(autoPlay);
    });

    document.querySelector('.avis__carousel').addEventListener('mouseleave', () => {
        autoPlay = setInterval(() => {
            if (currentSlide < getTotalSlides()) {
                currentSlide++;
            } else {
                currentSlide = 0;
            }
            updateCarousel();
        }, 5000);
    });

    // ============================================
    // LIGHTBOX
    // ============================================
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const realisationCards = document.querySelectorAll('.realisation-card');
    let currentImageIndex = 0;

    const images = Array.from(realisationCards).map(card => {
        const img = card.querySelector('img');
        return { src: img.src, alt: img.alt };
    });

    realisationCards.forEach((card, index) => {
        card.addEventListener('click', () => {
            currentImageIndex = index;
            openLightbox();
        });
    });

    function openLightbox() {
        lightboxImg.src = images[currentImageIndex].src;
        lightboxImg.alt = images[currentImageIndex].alt;
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
        lightboxImg.src = images[currentImageIndex].src;
        lightboxImg.alt = images[currentImageIndex].alt;
    });

    lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        currentImageIndex = (currentImageIndex + 1) % images.length;
        lightboxImg.src = images[currentImageIndex].src;
        lightboxImg.alt = images[currentImageIndex].alt;
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') lightboxPrev.click();
        if (e.key === 'ArrowRight') lightboxNext.click();
    });

    // ============================================
    // CONTACT FORM
    // ============================================
    const contactForm = document.getElementById('contactForm');
    const contactSuccess = document.getElementById('contactSuccess');
    const closeSuccess = document.getElementById('closeSuccess');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Basic validation
        const nom = document.getElementById('nom').value.trim();
        const telephone = document.getElementById('telephone').value.trim();
        const type = document.getElementById('type').value;
        const message = document.getElementById('message').value.trim();

        if (!nom || !telephone || !type || !message) {
            return;
        }

        // Simulate form submission
        const submitBtn = document.getElementById('submitBtn');
        submitBtn.innerHTML = '<svg class="spin" viewBox="0 0 24 24" width="18" height="18"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" fill="none" stroke-dasharray="30 60"/></svg> Envoi en cours...';
        submitBtn.disabled = true;

        setTimeout(() => {
            contactSuccess.classList.add('show');
            contactForm.reset();
            submitBtn.innerHTML = '<i data-lucide="send"></i> Envoyer ma demande';
            submitBtn.disabled = false;
            lucide.createIcons();
        }, 1500);
    });

    closeSuccess.addEventListener('click', () => {
        contactSuccess.classList.remove('show');
    });

    // Add spin animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .spin { animation: spin 1s linear infinite; }
    `;
    document.head.appendChild(style);

    // ============================================
    // SMOOTH SCROLL for all anchor links
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});
