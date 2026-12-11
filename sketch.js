const hero = document.getElementById("home");
const slides = document.querySelectorAll(".background-slide");
const dots = document.querySelectorAll(".carousel-dot");
const previousButton = document.getElementById("previousSlide");
const nextButton = document.getElementById("nextSlide");

let activeSlide = 0;

function showSlide(index) {
    if (slides.length !== 3) {
        console.error(
            "The background carousel needs exactly 3 background images."
        );
        return;
    }

    activeSlide = (index + slides.length) % slides.length;

    slides.forEach(function(slide, slideIndex) {

        slide.classList.toggle(
            "is-active",
            slideIndex === activeSlide
        );

    });

    dots.forEach(function(dot, dotIndex) {

        dot.classList.toggle(
            "is-active",
            dotIndex === activeSlide
        );

    });

}

if (hero) {

    hero.addEventListener("click", function(event) {

        if (event.target.closest("button, a")) {
            return;
        }

        showSlide(activeSlide + 1);

    });

}

if (previousButton) {

    previousButton.addEventListener("click", function(event) {

        event.stopPropagation();

        showSlide(activeSlide - 1);

    });

}

if (nextButton) {

    nextButton.addEventListener("click", function(event) {

        event.stopPropagation();

        showSlide(activeSlide + 1);

    });

}

dots.forEach(function(dot) {

    dot.addEventListener("click", function(event) {

        event.stopPropagation();

        showSlide(Number(dot.dataset.slide));

    });

});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", function() {

        const isOpen = mainNav.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    mainNav.querySelectorAll("a").forEach(function(link) {

        link.addEventListener("click", function() {

            mainNav.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}