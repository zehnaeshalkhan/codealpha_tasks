
// Select all gallery images
const images = document.querySelectorAll(".gallery-item img");

// Create lightbox container
const lightbox = document.createElement("div");
lightbox.classList.add("lightbox");

// Create large image
const lightboxImage = document.createElement("img");

// Create close button
const closeButton = document.createElement("span");
closeButton.innerHTML = "&times;";
closeButton.classList.add("close");

// Create previous button
const prevButton = document.createElement("button");
prevButton.innerHTML = "&#10094;";
prevButton.classList.add("prev");

// Create next button
const nextButton = document.createElement("button");
nextButton.innerHTML = "&#10095;";
nextButton.classList.add("next");

// Add elements to lightbox
lightbox.appendChild(closeButton);
lightbox.appendChild(prevButton);
lightbox.appendChild(lightboxImage);
lightbox.appendChild(nextButton);

document.body.appendChild(lightbox);

// Current image index
let currentIndex = 0;

// Function to show image
function showImage(index) {
    currentIndex = index;

    lightboxImage.src = images[currentIndex].src;
    lightboxImage.alt = images[currentIndex].alt;

    lightbox.classList.add("active");
}

// Click gallery image
images.forEach((image, index) => {
    image.addEventListener("click", () => {
        showImage(index);
    });
});

// Close lightbox
closeButton.addEventListener("click", () => {
    lightbox.classList.remove("active");
});

// Previous image
prevButton.addEventListener("click", () => {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    showImage(currentIndex);
});

// Next image
nextButton.addEventListener("click", () => {
    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    showImage(currentIndex);
});

// Close when clicking outside image
lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        lightbox.classList.remove("active");
    }
});

// Keyboard controls
document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("active")) {
        return;
    }

    if (event.key === "Escape") {
        lightbox.classList.remove("active");
    }

    if (event.key === "ArrowRight") {
        nextButton.click();
    }

    if (event.key === "ArrowLeft") {
        prevButton.click();
    }
});
