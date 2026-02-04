let images = [
    "/images/profile.jpg.jpg
    "/images/profile.jpg.jpg
    "/images/slide3.jpg"
];

let index = 0;

function showImage() {
    document.getElementById("sliderImage").src = images[index];
}

function nextImage() {
    index = (index + 1) % images.length;
    showImage();
}

function prevImage() {
    index = (index - 1 + images.length) % images.length;
    showImage();
}

// Auto slide every 3 seconds
setInterval(nextImage, 3000);
