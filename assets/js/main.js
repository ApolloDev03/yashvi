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


// type of product detail tab
document.addEventListener("DOMContentLoaded", function () {
    const tabButtons = document.querySelectorAll(".yeut-tab-button");
    const tabPanels = document.querySelectorAll(".yeut-tab-panel");

    tabButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const targetId = button.getAttribute("data-target");
            const targetPanel = document.getElementById(targetId);

            if (!targetPanel) {
                return;
            }

            tabButtons.forEach(function (item) {
                item.classList.remove("active");
                item.setAttribute("aria-selected", "false");
            });

            tabPanels.forEach(function (panel) {
                panel.classList.remove("active");
                panel.hidden = true;
            });

            button.classList.add("active");
            button.setAttribute("aria-selected", "true");

            targetPanel.hidden = false;
            targetPanel.classList.add("active");
        });
    });

    /* Keyboard navigation */
    tabButtons.forEach(function (button, index) {
        button.addEventListener("keydown", function (event) {
            let nextIndex = index;

            if (event.key === "ArrowDown" || event.key === "ArrowRight") {
                nextIndex = (index + 1) % tabButtons.length;
            } else if (
                event.key === "ArrowUp" ||
                event.key === "ArrowLeft"
            ) {
                nextIndex =
                    (index - 1 + tabButtons.length) %
                    tabButtons.length;
            } else {
                return;
            }

            event.preventDefault();
            tabButtons[nextIndex].focus();
            tabButtons[nextIndex].click();
        });
    });
});


// faqs product detail
document.addEventListener("DOMContentLoaded", function () {
    const faqItems = document.querySelectorAll(".yeufaq-item");

    faqItems.forEach(function (item) {
        const button = item.querySelector(".yeufaq-question");
        const answer = item.querySelector(".yeufaq-answer");

        button.addEventListener("click", function () {
            const isActive = item.classList.contains("active");

            faqItems.forEach(function (faq) {
                faq.classList.remove("active");
                faq.querySelector(".yeufaq-answer").style.display = "none";
            });

            if (!isActive) {
                item.classList.add("active");
                answer.style.display = "block";
            }
        });
    });
});
