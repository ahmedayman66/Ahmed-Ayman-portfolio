// ==================== PARTICLES ====================

const canvas = document.getElementById('particles-canvas');

if (canvas) {

    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    let animationId = null;
    let particleCount = 120;

    function initParticles() {

        if (animationId) cancelAnimationFrame(animationId);

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        particleCount = 130;

        if (window.innerWidth < 768) particleCount = 60;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) particleCount = 0;

        particlesArray = [];

        for (let i = 0; i < particleCount; i++) {

            particlesArray.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 1.5,
                speedX: (Math.random() - 0.5) * 1,
                speedY: (Math.random() - 0.5) * .8
            });

        }

        animateParticles();
    }

    function animateParticles() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let p of particlesArray) {

            p.x += p.speedX;
            p.y += p.speedY;

            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;

            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;

            ctx.fillStyle = 'rgba(59,130,246,0.4)';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();

        }

        animationId = requestAnimationFrame(animateParticles);
    }

    initParticles();

    // debounce resize
    let resizeTimeout;

    window.addEventListener('resize', () => {

        clearTimeout(resizeTimeout);

        resizeTimeout = setTimeout(() => {
            initParticles();
        }, 200);

    });

}


// ==================== TYPEWRITER ROLES ====================

const roles = [
    "AI Engineer",
    "Full Stack Developer",
    "MEAN Stack Expert",
    "Computer Vision Engineer"
];

const roleElement = document.getElementById("rotatingRoles");

if (roleElement) {

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeWriter() {

        const currentRole = roles[roleIndex];

        if (isDeleting) {

            roleElement.innerText = currentRole.substring(0, charIndex--);

            if (charIndex < 0) {

                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;

                setTimeout(typeWriter, 400);
                return;

            }

        } else {

            roleElement.innerText = currentRole.substring(0, charIndex++);

            if (charIndex > currentRole.length) {

                isDeleting = true;

                setTimeout(typeWriter, 1500);
                return;

            }

        }

        setTimeout(typeWriter, isDeleting ? 40 : 100);

    }

    typeWriter();

}


// ==================== ACTIVE NAV LINK ====================

const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-link');

if (sections.length && navItems.length) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const id = entry.target.getAttribute('id');

                navItems.forEach(link => {

                    link.classList.remove('active');

                    if (link.getAttribute('href') === `#${id}`) {

                        link.classList.add('active');

                    }

                });

            }

        });

    }, {
        threshold: 0.25,
        rootMargin: '-70px 0px -30% 0px'
    });

    sections.forEach(section => observer.observe(section));

}


// ==================== SMOOTH SCROLL ====================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener('click', function (e) {

        const target = document.querySelector(this.getAttribute('href'));

        if (target) {

            e.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

        }

    });

});


// ==================== LOGO CLICK SCROLL TOP ====================

const logoHome = document.getElementById('logoHome');

if (logoHome) {

    logoHome.addEventListener('click', () => {

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

    });

}


// ==================== SCROLL TO TOP BUTTON ====================

const scrollToTopBtn = document.getElementById('scrollToTopBtn');

if (scrollToTopBtn) {

    window.addEventListener('scroll', () => {

        if (window.scrollY > 300) {

            scrollToTopBtn.classList.add('show');

        } else {

            scrollToTopBtn.classList.remove('show');

        }

    });

    scrollToTopBtn.addEventListener('click', () => {

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

    });

}


// ==================== CONTACT FORM ====================

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm && formStatus) {

    contactForm.addEventListener('submit', async (e) => {

        e.preventDefault();

        formStatus.textContent = 'Sending message...';
        formStatus.className = 'form-status loading';
        formStatus.style.display = 'block';

        const formData = new FormData(contactForm);

        try {

            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {

                formStatus.textContent = 'Thank you for your message! I will get back to you soon.';
                formStatus.className = 'form-status success';

                contactForm.reset();

            } else {

                const data = await response.json();

                formStatus.textContent = data.error || 'Something went wrong. Please try again.';
                formStatus.className = 'form-status error';

            }

        } catch (error) {

            formStatus.textContent = 'Network error. Please check your connection and try again.';
            formStatus.className = 'form-status error';

        }

        setTimeout(() => {

            formStatus.style.display = 'none';

        }, 5000);

    });

}


// ==================== CV DOWNLOAD TRACKING ====================

const cvDownloadBtn = document.getElementById('cvDownloadBtn');

function openCV() {
    window.open('../CV/Ahmed_Ayman_Said.pdf', '_blank');
}

if (cvDownloadBtn) {

    cvDownloadBtn.addEventListener('click', async (e) => {

        e.preventDefault();

        const formData = new FormData();

        formData.append('message', 'Someone downloaded your CV from the portfolio website.');
        formData.append('_subject', '📄 CV Download Alert');

        try {

            const response = await fetch('https://formspree.io/f/maqlybkq', {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {

                console.log('CV download tracked');

            } else {

                console.error('Tracking failed');

            }

        } catch (error) {

            console.error('Tracking error:', error);

        }

        openCV();

    });

}













// ==================== MOBILE MENU WITH BLUR ====================
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
const mobileMenuClose = document.getElementById('mobileMenuClose');

if (hamburger && mobileMenu && mobileMenuOverlay) {
    const closeMenu = () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        mobileMenuOverlay.classList.remove('active');
        document.body.style.overflow = '';
    };
    
    const openMenu = () => {
        hamburger.classList.add('active');
        mobileMenu.classList.add('active');
        mobileMenuOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    };
    
    // Open menu when clicking hamburger
    hamburger.addEventListener('click', () => {
        if (mobileMenu.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    });
    
    // Close menu when clicking overlay
    if (mobileMenuOverlay) {
        mobileMenuOverlay.addEventListener('click', closeMenu);
    }
    
    // Close menu when clicking close button
    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', closeMenu);
    }
    
    // Close menu when clicking on a link
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
            
            const hash = link.getAttribute('href');
            if (hash && hash.startsWith('#')) {
                const target = document.querySelector(hash);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
}










// ==================== FADE-IN ANIMATION ON SCROLL ====================
const fadeElements = document.querySelectorAll('.fade-up');

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Optional: keep observing for re-animation? 
            // fadeObserver.unobserve(entry.target); // uncomment to animate only once
        }
    });
}, {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
});

fadeElements.forEach(el => fadeObserver.observe(el));




