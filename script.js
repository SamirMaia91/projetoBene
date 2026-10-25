const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuBtn.setAttribute("aria-expanded", isOpen);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuBtn.setAttribute("aria-expanded", "false");
        });
    });

    document.addEventListener("click", (event) => {
        if (
            !navLinks.contains(event.target) &&
            !menuBtn.contains(event.target)
        ) {
            navLinks.classList.remove("active");
            menuBtn.setAttribute("aria-expanded", "false");
        }
    });
}

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

const periodOptions = document.querySelectorAll(".period-option");
const periodCta = document.querySelector(".period-cta");

if (periodOptions.length && periodCta) {
    periodOptions.forEach((option) => {
        option.addEventListener("click", () => {
            periodOptions.forEach((periodOption) => {
                periodOption.setAttribute("aria-pressed", String(periodOption === option));
            });

            const whatsappUrl = new URL(periodCta.href);
            whatsappUrl.searchParams.set(
                "text",
                `Olá Victor! Tenho interesse em saber mais sobre o acompanhamento de ${option.dataset.period}.`
            );
            periodCta.href = whatsappUrl.toString();
        });
    });
}

const header = document.querySelector("header");

if (header) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });
}

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (!prefersReducedMotion.matches) {
    const revealGroups = [
        [".hero .tag, .hero h1, .hero-description, .hero-buttons, .credentials", "up"],
        [".hero-image", "left"],
        [".section-heading, .period-content, .cta-content", "up"],
        [".section-content", "right"],
        [".service-card, .advantage", "up"]
    ];

    revealGroups.forEach(([selector, direction]) => {
        document.querySelectorAll(selector).forEach((element, index) => {
            element.classList.add("reveal");
            element.dataset.reveal = direction;
            element.style.setProperty("--reveal-delay", `${Math.min(index * 100, 300)}ms`);
        });
    });

    document.body.classList.add("motion-ready");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        document.querySelectorAll(".reveal").forEach((element) => {
            revealObserver.observe(element);
        });
    } else {
        document.querySelectorAll(".reveal").forEach((element) => {
            element.classList.add("is-visible");
        });
    }
}