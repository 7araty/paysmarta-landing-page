
/* ==========================================
   PAYSMARTA - NAVIGATION
========================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const header = document.querySelector(".header");

// Mobile navigation toggle

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close mobile navigation after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});


/* ==========================================
   AUTOMATIC ACTIVE NAVIGATION
========================================== */

// Get all navigation links that point to page sections

const sectionLinks = document.querySelectorAll(
    '.nav-links a[href^="#"]:not(.nav-button)'
);

// Get the corresponding page sections

const sections = Array.from(sectionLinks)
    .map(link => {
        const id = link.getAttribute("href");
        return document.querySelector(id);
    })
    .filter(section => section !== null);


// Update active navigation link

function updateActiveNavigation() {

    const headerHeight = header.offsetHeight;
    const scrollPosition = window.scrollY + headerHeight + 120;

    let currentSection = sections[0];

    sections.forEach(section => {

        if (section.offsetTop <= scrollPosition) {
            currentSection = section;
        }

    });

    // Handle reaching the bottom of the page

    if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5
    ) {
        currentSection = sections[sections.length - 1];
    }

    if (!currentSection) return;

    sectionLinks.forEach(link => {

        const isActive =
            link.getAttribute("href") === `#${currentSection.id}`;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }

    });
}


// Listen for scrolling

window.addEventListener(
    "scroll",
    updateActiveNavigation,
    { passive: true }
);

// Set initial active link

window.addEventListener("load", updateActiveNavigation);

window.addEventListener("resize", updateActiveNavigation);


/* ==========================================
   AUTOMATIC COPYRIGHT YEAR
========================================== */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
