
document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (!menuToggle || !navLinks) return;

    menuToggle.addEventListener("click", function (e) {
        e.stopPropagation();

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", function () {

            navLinks.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");

        });
    });

    // Close menu when clicking outside
    document.addEventListener("click", function (e) {

        if (
            !navLinks.contains(e.target) &&
            !menuToggle.contains(e.target)
        ) {
            navLinks.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        }

    });

});



    // =====================================
    // 2. AMOUNT BUTTONS
    // =====================================

    const amounts = document.querySelectorAll(".amount");

    amounts.forEach(btn => {

        btn.addEventListener("click", () => {

            amounts.forEach(b => b.classList.remove("active"));

            btn.classList.add("active");

        });

    });


    // =====================================
    // 3. GALLERY LIGHTBOX
    // =====================================

    const images = document.querySelectorAll(".gallery-img");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");

    if (lightbox && lightboxImg) {

        images.forEach(img => {

            img.addEventListener("click", () => {

                lightbox.style.display = "flex";
                lightboxImg.src = img.src;

            });

        });

        lightbox.addEventListener("click", () => {

            lightbox.style.display = "none";

        });

    }


    // =====================================
    // 4. DONATION AMOUNT SELECTION
    // =====================================

    const amountButtons = document.querySelectorAll(".amount-btn");
    const customAmount = document.getElementById("customAmount");
    const donateButton = document.getElementById("donateButton");

    let selectedAmount = 0;

    amountButtons.forEach(button => {

        button.addEventListener("click", () => {

            amountButtons.forEach(btn =>
                btn.classList.remove("active")
            );

            button.classList.add("active");

            selectedAmount = Number(
                button.getAttribute("data-amount")
            );

            if (customAmount) {
                customAmount.value = "";
            }

        });

    });

    if (customAmount) {

        customAmount.addEventListener("input", () => {

            amountButtons.forEach(btn =>
                btn.classList.remove("active")
            );

            selectedAmount = Number(customAmount.value);

        });

    }

    if (donateButton) {

        donateButton.addEventListener("click", () => {

            if (selectedAmount <= 0 || !Number.isFinite(selectedAmount)) {

                alert("Please select or enter a donation amount.");

            } else {

                alert("Thank you for donating $" + selectedAmount);

            }

        });

    }

});
