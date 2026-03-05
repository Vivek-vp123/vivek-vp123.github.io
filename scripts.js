/* ===================================================
   VIVEK PARIHAR — PORTFOLIO SCRIPTS
   Interactive features: Nav scroll, skill tabs, 
   timeline reveal, stat counter, smooth scroll,
   contact form, mobile menu
=================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ======================== NAVBAR SCROLL EFFECT ========================
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    const handleNavScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active nav link based on scroll position
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleNavScroll, { passive: true });
    handleNavScroll();

    // ======================== SMOOTH SCROLL ========================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = anchor.getAttribute('href').substring(1);
            const targetEl = document.getElementById(targetId);
            if (targetEl) {
                targetEl.scrollIntoView({ behavior: 'smooth' });
                // Close mobile menu if open
                const navLinksEl = document.getElementById('nav-links');
                const menuBtn = document.getElementById('mobile-menu-btn');
                if (navLinksEl) navLinksEl.classList.remove('open');
                if (menuBtn) menuBtn.classList.remove('active');
            }
        });
    });

    // ======================== MOBILE MENU ========================
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinksContainer = document.getElementById('nav-links');

    if (mobileMenuBtn && navLinksContainer) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            navLinksContainer.classList.toggle('open');
        });
    }

    // ======================== SKILL TABS ========================
    const skillTabs = document.querySelectorAll('.skill-tab');
    const skillPanels = document.querySelectorAll('.skill-panel');

    skillTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.dataset.tab;

            // Update active tab
            skillTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Update active panel
            skillPanels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.id === `panel-${targetTab}`) {
                    panel.classList.add('active');
                    // Animate skill bars when panel becomes visible
                    animateSkillBars(panel);
                }
            });
        });
    });

    // ======================== SKILL BAR ANIMATION ========================
    const animateSkillBars = (container) => {
        const fills = container.querySelectorAll('.skill-progress-fill');
        fills.forEach(fill => {
            fill.style.width = '0';
            setTimeout(() => {
                fill.style.width = fill.dataset.level + '%';
            }, 100);
        });
    };

    // ======================== SCROLL REVEAL / INTERSECTION OBSERVER ========================
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.1
    };

    // Reveal elements
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Add reveal class to elements
    const revealTargets = [
        '.about-card',
        '.about-stats',
        '.about-main',
        '.skill-card',
        '.project-card',
        '.contact-wrapper',
        '.section-label',
        '.section-title',
        '.section-subtitle'
    ];

    revealTargets.forEach(selector => {
        document.querySelectorAll(selector).forEach(el => {
            el.classList.add('reveal');
            revealObserver.observe(el);
        });
    });

    // Timeline items
    const timelineItems = document.querySelectorAll('.timeline-item');
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.2 });

    timelineItems.forEach(item => timelineObserver.observe(item));

    // ======================== SKILL BARS — INITIAL ANIMATION ========================
    const skillsSection = document.getElementById('skills');
    let skillsAnimated = false;

    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !skillsAnimated) {
                skillsAnimated = true;
                const activePanel = document.querySelector('.skill-panel.active');
                if (activePanel) {
                    animateSkillBars(activePanel);
                }
            }
        });
    }, { threshold: 0.3 });

    if (skillsSection) {
        skillsObserver.observe(skillsSection);
    }

    // ======================== STAT COUNTER ANIMATION ========================
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;

    const animateCounter = (el) => {
        const target = parseInt(el.dataset.target);
        const duration = 1500;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                el.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                el.textContent = target;
            }
        };

        updateCounter();
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                statsAnimated = true;
                statNumbers.forEach(num => animateCounter(num));
            }
        });
    }, { threshold: 0.5 });

    const statsContainer = document.querySelector('.about-stats');
    if (statsContainer) {
        statsObserver.observe(statsContainer);
    }

    // ======================== CONTACT FORM ========================
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;

            // Show loading state
            submitBtn.innerHTML = '<span class="material-icons-outlined" style="animation: spin 1s linear infinite;">sync</span> Sending...';
            submitBtn.disabled = true;

            try {
                const formData = new FormData(contactForm);
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    body: formData
                });

                const result = await response.json();

                if (result.success) {
                    submitBtn.innerHTML = '<span class="material-icons-outlined">check_circle</span> Message Sent!';
                    submitBtn.style.background = '#10b981';
                    contactForm.reset();
                } else {
                    submitBtn.innerHTML = '<span class="material-icons-outlined">error</span> Failed. Try again.';
                    submitBtn.style.background = '#ef4444';
                }
            } catch (error) {
                submitBtn.innerHTML = '<span class="material-icons-outlined">error</span> Network Error';
                submitBtn.style.background = '#ef4444';
            }

            // Reset button after delay
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
            }, 3000);
        });
    }

    // ======================== TYPING EFFECT FOR HERO ========================
    const heroTitle = document.querySelector('.hero-title-line.accent');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        heroTitle.style.opacity = '1';
        heroTitle.style.animation = 'none';

        let charIndex = 0;
        const typeDelay = 500; // Wait for the first line to appear

        setTimeout(() => {
            const typeChar = () => {
                if (charIndex < text.length) {
                    heroTitle.textContent += text.charAt(charIndex);
                    charIndex++;
                    setTimeout(typeChar, 80);
                }
            };
            typeChar();
        }, typeDelay);
    }

    // ======================== PARALLAX EFFECT ON HERO GLOWS ========================
    const heroGlows = document.querySelectorAll('.hero-glow');

    window.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;

        heroGlows.forEach((glow, index) => {
            const speed = (index + 1) * 15;
            glow.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
        });
    }, { passive: true });

});

// Spin animation for loading
const style = document.createElement('style');
style.textContent = `@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`;
document.head.appendChild(style);

// ======================== RESUME MODAL ========================
function openResumeModal() {
    const modal = document.getElementById('resume-modal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeResumeModal() {
    const modal = document.getElementById('resume-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeResumeModal();
    }
});
