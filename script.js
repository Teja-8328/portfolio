// =========================
// Typing Animation
// =========================

const heroRole = document.querySelector(".hero-role");

const roles = [
    "Front-End Developer",
    "Web Designer",
    "JavaScript Learner",
    "B.Tech CSE Student"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (!isDeleting) {

        heroRole.textContent =
            currentRole.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentRole.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        heroRole.textContent =
            currentRole.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            isDeleting = false;

            roleIndex =
                (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(
        typeEffect,
        isDeleting ? 60 : 120
    );
}

typeEffect();


// =========================
// Scroll Reveal Animation
// =========================

const sections = document.querySelectorAll(
    ".about-section, .skills-section, .projects-section, .contact-section"
);

sections.forEach(section => {
    section.classList.add("hidden");
});

function revealOnScroll() {

    const triggerBottom =
        window.innerHeight * 0.85;

    sections.forEach(section => {

        const sectionTop =
            section.getBoundingClientRect().top;

        if (sectionTop < triggerBottom) {

            section.classList.add("show");
        }
    });
}

window.addEventListener(
    "scroll",
    revealOnScroll
);

revealOnScroll();


// =========================
// Active Navbar Highlight
// =========================

const navLinks =
    document.querySelectorAll(".nav-links a");

const pageSections =
    document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let currentSection = "";

    pageSections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        if (pageYOffset >= sectionTop) {

            currentSection =
                section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {

            link.classList.add("active");
        }
    });
});


// =========================
// Animated Skill Bars
// =========================

function animateSkillBars() {

    const skillSection =
        document.querySelector(".skills-section");

    const skillPosition =
        skillSection.getBoundingClientRect().top;

    const screenPosition =
        window.innerHeight * 0.8;

    if (skillPosition < screenPosition) {

        document.querySelector(
            ".html-progress"
        ).style.width = "90%";

        document.querySelector(
            ".css-progress"
        ).style.width = "85%";

        document.querySelector(
            ".js-progress"
        ).style.width = "80%";

        document.querySelector(
            ".python-progress"
        ).style.width = "60%";

        document.querySelector(
            ".github-progress"
        ).style.width = "85%";
    }
}

window.addEventListener(
    "scroll",
    animateSkillBars
);

animateSkillBars();


// =========================
// Floating Profile Effect
// =========================

const profileImage =
    document.querySelector(".profile-image");

let move = 0;

setInterval(() => {

    move = move === 0 ? 10 : 0;

    profileImage.style.transform =
        `translateY(${move}px)`;

}, 1500);


// =========================
// Button Hover Glow
// =========================

const projectButton =
    document.querySelector(".view-project-btn");

projectButton.addEventListener(
    "mouseenter",
    () => {

        projectButton.style.boxShadow =
            "0 0 25px #8b5cf6";
    }
);

projectButton.addEventListener(
    "mouseleave",
    () => {

        projectButton.style.boxShadow =
            "none";
    }
);


// =========================
// Dynamic Background Stars
// =========================

function createStar() {

    const star =
        document.createElement("div");

    star.style.position = "fixed";
    star.style.width = "3px";
    star.style.height = "3px";
    star.style.background = "white";
    star.style.borderRadius = "50%";
    star.style.left =
        Math.random() * window.innerWidth + "px";

    star.style.top = "-10px";

    star.style.opacity = Math.random();

    document.body.appendChild(star);

    let position = -10;

    const fall = setInterval(() => {

        position += 2;

        star.style.top =
            position + "px";

        if (
            position >
            window.innerHeight
        ) {

            clearInterval(fall);

            star.remove();
        }

    }, 20);
}

setInterval(createStar, 300);


// =========================
// Welcome Message
// =========================

window.addEventListener("load", () => {

    console.log(
        "Welcome to Degala Surya Teja's Portfolio"
    );
});