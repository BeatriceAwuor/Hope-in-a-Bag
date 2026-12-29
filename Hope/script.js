

document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (!menuToggle || !navLinks) return;

    menuToggle.addEventListener("click", function (event) {

        event.preventDefault();

        const open = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(open));
        menuToggle.innerHTML = open ? "&times;" : "☰";

    });

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.innerHTML = "☰";

        });

    });

});
document.addEventListener("DOMContentLoaded", function () {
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


// ======================================
// HOPE IN A BAG - PROGRAM PHOTO GALLERIES
// ======================================

// ADD AS MANY PHOTOS AS YOU WANT BELOW

const programGalleryData = {

    education: {
        title: "Education Support",
        description: "Helping children access education and build a brighter future.",
        images: [
            "images/programs/education/education1.jpg",
            "images/programs/education/education2.jpg",
            "images/programs/education/education3.jpg",
            "images/programs/education/education4.jpg",
            "images/programs/education/education5.jpg"
        ]
    },

    srhr: {
        title: "SRHR Mentorship",
        description: "Creating safe spaces for learning and empowerment.",
        images: [
            "images/programs/srhr/srhr1.jpg",
            "images/programs/srhr/srhr2.jpg",
            "images/programs/srhr/srhr3.jpg"
        ]
    },

    "life-skills": {
        title: "Life Skills",
        description: "Equipping children with practical skills for everyday life.",
        images: [
            "images/programs/life-skills/life1.jpg",
            "images/programs/life-skills/life2.jpg",
            "images/programs/life-skills/life3.jpg"
        ]
    },

    "child-mentorship": {
        title: "Child Mentorship",
        description: "Building confidence, resilience and positive relationships.",
        images: [
            "images/programs/child-mentorship/child1.jpg",
            "images/programs/child-mentorship/child2.jpg",
            "images/programs/child-mentorship/child3.jpg"
        ]
    },

    food: {
        title: "Food Program",
        description: "Sharing food, care and nourishment with children in need.",
        images: [
            "images/programs/food/food1.jpg",
            "images/programs/food/food2.jpg",
            "images/programs/food/food3.jpg"
        ]
    }

};


// ======================================
// GALLERY ELEMENTS
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    const modal = document.getElementById("programGallery");
    const title = document.getElementById("galleryTitle");
    const description = document.getElementById("galleryDescription");
    const gallery = document.getElementById("galleryImages");

    const lightbox = document.getElementById("photoLightbox");
    const lightboxImage = document.getElementById("lightboxImage");

    const closeGalleryBtn = document.getElementById("closeGallery");
    const closeLightboxBtn = document.getElementById("closeLightbox");


    // OPEN PROGRAM GALLERY

    function openGallery(program) {

        const data = programGalleryData[program];

        if (!data || !modal) return;

        title.textContent = data.title;
        description.textContent = data.description;

        gallery.innerHTML = "";

        if (data.images.length === 0) {
            gallery.textContent = "Photos will be added soon.";
        }

        data.images.forEach((imagePath, index) => {

            const image = document.createElement("img");

            image.src = imagePath;
            image.alt = data.title + " photo " + (index + 1);
            image.loading = "lazy";

            image.onerror = function () {
                this.alt = "Image could not be loaded: " + imagePath;
                this.style.display = "none";
                console.error("Image not found:", imagePath);
            };

            image.addEventListener("click", function () {
                lightboxImage.src = imagePath;
                lightboxImage.alt = data.title;
                lightbox.classList.add("active");
            });

            gallery.appendChild(image);

        });

        modal.classList.add("active");
        document.body.style.overflow = "hidden";
    }


    // VIEW PHOTOS BUTTONS

    document.addEventListener("click", function (event) {

        const button = event.target.closest(".view-gallery-btn");

        if (!button) return;

        event.preventDefault();
        event.stopPropagation();

        const program = button.dataset.gallery;

        openGallery(program);

    });


    // CLOSE GALLERY

    function closeGallery() {

        modal.classList.remove("active");
        document.body.style.overflow = "";

    }

    closeGalleryBtn.addEventListener("click", closeGallery);

    modal.addEventListener("click", function (event) {

        if (event.target === modal) {
            closeGallery();
        }

    });


    // CLOSE FULL SIZE IMAGE

    function closeLightbox() {

        lightbox.classList.remove("active");
        lightboxImage.src = "";

    }

    closeLightboxBtn.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });


    // ESCAPE KEY

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeLightbox();
            closeGallery();

        }

    });

});
// EXISTING WEBSITE JAVASCRIPT

// PROGRAM PHOTO GALLERY JAVASCRIPT

const programPhotos = {

    education: {
        title: "Education Support",
        images: [
            "images/programs/education.jpg",
            "images/programs/education-2.jpg",
            "images/programs/education-3.jpg"
        ]
    },

    mentorship: {
        title: "SRHR Mentorship",
        images: [
            "images/programs/mentorship.jpg",
            "images/programs/mentorship-2.jpg",
            "images/programs/mentorship-3.jpg"
        ]
    },

    food: {
        title: "Food Program",
        images: [
            "images/programs/food.jpg",
            "images/programs/food-2.jpg",
            "images/programs/food-3.jpg"
        ]
    },

    skating: {
        title: "Skating & Talent Development",
        images: [
            "images/programs/skating.jpg",
            "images/programs/skating-2.jpg",
            "images/programs/skating-3.jpg"
        ]
    }

};

const programModal = document.getElementById("programPhotoModal");
const modalImage = document.getElementById("programModalImage");
const modalTitle = document.getElementById("programModalTitle");
const photoCounter = document.getElementById("programPhotoCounter");

let currentPhotos = [];
let currentPhotoIndex = 0;

function showProgramPhoto() {

    modalImage.src = currentPhotos[currentPhotoIndex];

    photoCounter.textContent =
        "Photo " + (currentPhotoIndex + 1) +
        " of " + currentPhotos.length;

}

document.querySelectorAll(".view-photos").forEach(button => {

    button.addEventListener("click", function() {

        const program = this.dataset.program;

        currentPhotos = programPhotos[program].images;
        currentPhotoIndex = 0;

        modalTitle.textContent = programPhotos[program].title;

        showProgramPhoto();

        programModal.classList.add("active");
        programModal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

    });

});


document.getElementById("nextPhoto").addEventListener("click", function() {

    currentPhotoIndex =
        (currentPhotoIndex + 1) % currentPhotos.length;

    showProgramPhoto();

});


document.getElementById("previousPhoto").addEventListener("click", function() {

    currentPhotoIndex =
        (currentPhotoIndex - 1 + currentPhotos.length) % currentPhotos.length;

    showProgramPhoto();

});


function closeProgramGallery() {

    programModal.classList.remove("active");
    programModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}


document.getElementById("programModalClose")
    .addEventListener("click", closeProgramGallery);


programModal.addEventListener("click", function(event) {

    if (event.target === programModal) {
        closeProgramGallery();
    }

});


document.addEventListener("keydown", function(event) {

    if (!programModal.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeProgramGallery();
    }

    if (event.key === "ArrowRight") {
        document.getElementById("nextPhoto").click();
    }

    if (event.key === "ArrowLeft") {
        document.getElementById("previousPhoto").click();
    }

});

