AOS.init({
    duration: 900,
    once: true,
    offset: 80
});

window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".ye-navbar");

    if (window.scrollY > 40) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

const yeHeroSwiper = new Swiper(".yeHeroSwiper", {
    loop: true,
    speed: 1000,
    effect: "fade",
    fadeEffect: {
        crossFade: true,
    },
    autoplay: {
        delay: 15500,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".ye-swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".ye-swiper-next",
        prevEl: ".ye-swiper-prev",
    },
});

// product link 

document.addEventListener("DOMContentLoaded", function () {
    const productLink = document.querySelector(
        '.ye-dropdown-link[href="product.html"]'
    );

    if (!productLink) return;

    productLink.addEventListener(
        "click",
        function (event) {
            const clickedOnArrow = event.target.closest(".ye-nav-arrow");

            // Clicking the arrow keeps Bootstrap dropdown behaviour.
            if (clickedOnArrow) {
                return;
            }

            // Clicking Product text opens product.html.
            event.preventDefault();
            event.stopImmediatePropagation();

            window.location.href = productLink.href;
        },
        true
    );
});
