
// ==========================================
// AZTEC — RESPONSIVE MAIN JAVASCRIPT
// ==========================================


// 1. SELECT HTML ELEMENTS
// ==========================================

const navbar = document.querySelector("#navbar");
const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");

const navigationLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id]");

const typingText = document.querySelector(".typing-text");
const scrollProgress = document.querySelector("#scrollProgress");
const yearElement = document.querySelector("#year");

const magneticButtons = document.querySelectorAll(
    ".btn-primary, .btn-secondary, .nav-cta"
);

const statNumbers = document.querySelectorAll(".stat-number");
const particleContainer = document.querySelector(".hero-particles");

const revealElements = document.querySelectorAll(".reveal");


// 2. DEVICE SETTINGS
// ==========================================

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

const hasFinePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;

const isMobile = window.matchMedia(
    "(max-width: 768px)"
).matches;


// 3. MOBILE NAVIGATION
// ==========================================

if (menuToggle && navLinks) {

    const menuIcon = menuToggle.querySelector("i");

    function closeMenu() {

        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        if (menuIcon) {
            menuIcon.classList.remove("fa-xmark");
            menuIcon.classList.add("fa-bars");
        } else {
            menuToggle.textContent = "☰";
        }
    }

    function openMenu() {

        navLinks.classList.add("active");
        menuToggle.classList.add("active");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute(
            "aria-label",
            "Close navigation menu"
        );

        if (menuIcon) {
            menuIcon.classList.remove("fa-bars");
            menuIcon.classList.add("fa-xmark");
        } else {
            menuToggle.textContent = "×";
        }
    }

    menuToggle.addEventListener("click", function (event) {

        event.stopPropagation();

        const isOpen =
            navLinks.classList.contains("active");

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }

    });

    // Close after clicking a navigation link.

    navigationLinks.forEach(link => {

        link.addEventListener("click", closeMenu);

    });

    // Close using Escape.

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });

    // Close when clicking outside the menu.

    document.addEventListener("click", event => {

        if (
            navLinks.classList.contains("active") &&
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }

    });

    // Close if switching back to desktop width.

    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {
            closeMenu();
        }

    });

}


// 4. NAVBAR SCROLL EFFECT
// ==========================================

function updateNavbar() {

    if (!navbar) return;

    navbar.classList.toggle(
        "scrolled",
        window.scrollY > 50
    );

}

window.addEventListener(
    "scroll",
    updateNavbar,
    { passive: true }
);

updateNavbar();


// 5. ACTIVE NAVIGATION LINK
// ==========================================

if (
    sections.length &&
    navigationLinks.length &&
    "IntersectionObserver" in window
) {

    const sectionObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const currentId = entry.target.id;

                navigationLinks.forEach(link => {

                    const isActive =
                        link.getAttribute("href") === `#${currentId}`;

                    link.classList.toggle("active", isActive);

                });

            });

        },
        {
            rootMargin: "-35% 0px -55% 0px"
        }
    );

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

}


// 6. COPYRIGHT YEAR
// ==========================================

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// 7. HERO TYPING TEXT
// ==========================================

if (typingText && !prefersReducedMotion) {

    const words = [
        "WEBSITES.",
        "INTERFACES.",
        "SAAS UI.",
        "EXPERIENCES.",
        "ANIMATIONS."
    ];

    let wordIndex = 0;

    setInterval(() => {

        wordIndex = (wordIndex + 1) % words.length;

        typingText.textContent = words[wordIndex];

    }, 2200);

}


// 8. MAGNETIC BUTTON EFFECT
// ==========================================

// Mouse-only effect.
// Disabled on touchscreens intentionally.

if (hasFinePointer && !prefersReducedMotion) {

    magneticButtons.forEach(button => {

        button.addEventListener("mousemove", event => {

            const rect = button.getBoundingClientRect();

            const x =
                event.clientX - rect.left - rect.width / 2;

            const y =
                event.clientY - rect.top - rect.height / 2;

            button.style.transform =
                `translate(${x * 0.12}px, ${y * 0.12}px)`;

        });

        button.addEventListener("mouseleave", () => {

            button.style.transform = "";

        });

    });

}


// 9. ANIMATED STAT COUNTERS
// ==========================================

if (
    statNumbers.length &&
    "IntersectionObserver" in window
) {

    const counterObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const element = entry.target;

                const target = Number(element.dataset.target);
                const suffix = element.dataset.suffix || "";

                counterObserver.unobserve(element);

                if (!Number.isFinite(target)) return;

                if (prefersReducedMotion) {

                    element.textContent = target + suffix;
                    return;

                }

                const duration = 1500;
                const startTime = performance.now();

                function updateCounter(currentTime) {

                    const progress = Math.min(
                        (currentTime - startTime) / duration,
                        1
                    );

                    const easedProgress =
                        1 - Math.pow(1 - progress, 3);

                    const currentValue = Math.floor(
                        easedProgress * target
                    );

                    element.textContent =
                        currentValue + suffix;

                    if (progress < 1) {

                        requestAnimationFrame(updateCounter);

                    } else {

                        element.textContent =
                            target + suffix;

                    }

                }

                requestAnimationFrame(updateCounter);

            });

        },
        {
            threshold: 0.25
        }
    );

    statNumbers.forEach(number => {
        counterObserver.observe(number);
    });

} else {

    statNumbers.forEach(number => {

        number.textContent =
            (number.dataset.target || "0") +
            (number.dataset.suffix || "");

    });

}


// 10. SCROLL PROGRESS BAR
// ==========================================

function updateScrollProgress() {

    if (!scrollProgress) return;

    const scrollableHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    if (scrollableHeight <= 0) {

        scrollProgress.style.width = "0%";
        return;

    }

    const progress =
        (window.scrollY / scrollableHeight) * 100;

    scrollProgress.style.width =
        `${Math.min(progress, 100)}%`;

}

window.addEventListener(
    "scroll",
    updateScrollProgress,
    { passive: true }
);

window.addEventListener(
    "resize",
    updateScrollProgress,
    { passive: true }
);

updateScrollProgress();


// 11. HERO PARTICLES
// ==========================================

if (particleContainer && !prefersReducedMotion) {

    // Fewer particles on mobile to reduce workload.

    const particleCount = isMobile ? 8 : 25;

    const fragment = document.createDocumentFragment();

    for (let i = 0; i < particleCount; i++) {

        const particle = document.createElement("span");

        particle.classList.add("particle");

        particle.style.left =
            `${Math.random() * 100}%`;

        particle.style.top =
            `${Math.random() * 100}%`;

        particle.style.setProperty(
            "--size",
            `${Math.random() * 4 + 2}px`
        );

        particle.style.setProperty(
            "--duration",
            `${Math.random() * 8 + 6}s`
        );

        particle.style.setProperty(
            "--delay",
            `${Math.random() * -10}s`
        );

        particle.style.setProperty(
            "--drift",
            `${Math.random() * 100 - 50}px`
        );

        fragment.appendChild(particle);

    }

    particleContainer.appendChild(fragment);

}


// 12. REVEAL ANIMATIONS
// ==========================================

function showAllRevealElements() {

    revealElements.forEach(element => {

        element.style.opacity = "1";
        element.style.visibility = "visible";
        element.style.transform = "none";

    });

}


// Respect reduced-motion preferences.

if (prefersReducedMotion) {

    showAllRevealElements();

} else if (
    window.gsap &&
    window.ScrollTrigger
) {

    // GSAP available.

    gsap.registerPlugin(ScrollTrigger);

    // Set initial states before animation.

    gsap.set(revealElements, {
        autoAlpha: 0,
        y: 35
    });

    revealElements.forEach(element => {

        gsap.to(element, {

            autoAlpha: 1,
            y: 0,

            duration: isMobile ? 0.65 : 0.85,

            ease: "power2.out",

            scrollTrigger: {

                trigger: element,

                start: "top 92%",

                once: true,

                invalidateOnRefresh: true

            }

        });

    });

    // Refresh after images and other assets load.

    window.addEventListener("load", () => {

        requestAnimationFrame(() => {
            ScrollTrigger.refresh();
        });

    });

    // Refresh after web fonts are ready.

    if (document.fonts && document.fonts.ready) {

        document.fonts.ready.then(() => {

            ScrollTrigger.refresh();

        });

    }

    // Refresh after orientation changes.

    window.addEventListener("orientationchange", () => {

        setTimeout(() => {
            ScrollTrigger.refresh();
        }, 300);

    });

} else if (
    revealElements.length &&
    "IntersectionObserver" in window
) {

    // Fallback if GSAP fails to load.

    const revealObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                entry.target.style.opacity = "1";
                entry.target.style.visibility = "visible";
                entry.target.style.transform = "none";

                revealObserver.unobserve(entry.target);

            });

        },
        {
            threshold: 0.08
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

} else {

    // Final fallback: never leave content hidden.

    showAllRevealElements();

}


// 13. INITIALIZATION
// ==========================================

console.log(
    "AZTEC initialized successfully.",
    {
        mobile: isMobile,
        reducedMotion: prefersReducedMotion,
        gsapAvailable: Boolean(window.gsap),
        scrollTriggerAvailable: Boolean(window.ScrollTrigger)
    }
);
// ==========================================
// 14. CONTACT FORM SUBMISSION
// ==========================================

const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");

if (contactForm && formStatus) {

    contactForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const button = contactForm.querySelector(
            'button[type="submit"]'
        );

        const originalText = button.innerHTML;

        button.disabled = true;
        button.textContent = "SENDING...";

        formStatus.textContent = "";
        formStatus.className = "";

        try {

            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {

                formStatus.textContent =
                    "✓ MESSAGE SENT. I'LL BE IN TOUCH!";

                formStatus.className = "form-success";

                contactForm.reset();

            } else {

                formStatus.textContent =
                    "Unable to send. Please try again.";

                formStatus.className = "form-error";

            }

        } catch (error) {

            formStatus.textContent =
                "Connection error. Please try again.";

            formStatus.className = "form-error";

        } finally {

            button.disabled = false;
            button.innerHTML = originalText;

        }

    });

}