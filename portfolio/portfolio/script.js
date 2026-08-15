/* =========================
   NAVBAR
========================= */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 40) {

        navbar.style.boxShadow =
            "0 5px 30px rgba(0,0,0,.08)";

    } else {

        navbar.style.boxShadow = "none";

    }

});


/* =========================
   MOBILE MENU
========================= */

const menuBtn =
    document.querySelector(".menu-btn");

const nav =
    document.querySelector("nav");

menuBtn.addEventListener("click", () => {

    nav.classList.toggle("mobile-open");

});


/* =========================
   SCROLL REVEAL
========================= */

const elements =
    document.querySelectorAll(
        ".section-heading, .about-content, .skill-card, .project-card, .service-item, .contact"
    );


const observer =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                }

            });

        },
        {
            threshold: 0.15
        }
    );


elements.forEach((element) => {

    element.classList.add("reveal");

    observer.observe(element);

});


/* =========================
   PROJECT IMAGE HOVER
========================= */

const project =
    document.querySelector(".project-card");

if (project) {

    project.addEventListener("mousemove", (e) => {

        const rect =
            project.getBoundingClientRect();

        const x =
            ((e.clientX - rect.left) / rect.width - .5) * 8;

        const y =
            ((e.clientY - rect.top) / rect.height - .5) * 8;

        project.style.transform =
            `perspective(1000px)
             rotateY(${x}deg)
             rotateX(${-y}deg)`;

    });


    project.addEventListener("mouseleave", () => {

        project.style.transform =
            "perspective(1000px) rotateY(0) rotateX(0)";

    });

}
/* =====================================================
   CINEMATIC CURSOR GLOW
===================================================== */

const cursorGlow =
    document.querySelector(".cursor-glow");

document.addEventListener(
    "mousemove",
    (e) => {

        if (!cursorGlow) return;

        cursorGlow.style.left =
            e.clientX + "px";

        cursorGlow.style.top =
            e.clientY + "px";

    }
);
/* =====================================================
   CINEMATIC PORTFOLIO INTRO
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const intro = document.getElementById("intro");
    const percent = document.getElementById("introPercent");

    if (!intro || !percent) return;

    let number = 0;

    const counter = setInterval(() => {

        number += Math.floor(Math.random() * 7) + 1;

        if (number >= 100) {

            number = 100;

            clearInterval(counter);

        }

        percent.textContent =
            String(number).padStart(2, "0");

    }, 45);


    /* Finish intro */

    setTimeout(() => {

        intro.classList.add("intro-hide");

        document.body.classList.add("portfolio-ready");

    }, 3200);

});
/* =====================================================
   HOME PROFILE — SMOOTH CINEMATIC 3D TILT
===================================================== */

const homeProfile = document.querySelector(
    "section#home .image-frame"
);

if (homeProfile) {

    homeProfile.addEventListener("mousemove", (e) => {

        const rect = homeProfile.getBoundingClientRect();

        const mouseX =
            (e.clientX - rect.left) / rect.width;

        const mouseY =
            (e.clientY - rect.top) / rect.height;

        /* Center = 0 */

        const rotateY = (mouseX - 0.5) * 14;

        const rotateX = (0.5 - mouseY) * 10;


        homeProfile.style.transform =
            `perspective(1400px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             scale(1.015)`;
    });


    homeProfile.addEventListener("mouseleave", () => {

        homeProfile.style.transform =
            `perspective(1400px)
             rotateX(0deg)
             rotateY(0deg)
             scale(1)`;

    });

}