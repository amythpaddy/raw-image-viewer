const selectFolderBtn = document.getElementById('select-folder');
const imageDisplay = document.getElementById('image-display');
const imageContainer = document.getElementById('image-container');
const prevImageBtn = document.getElementById('prev-image');
const nextImageBtn = document.getElementById('next-image');
const zoomInBtn = document.getElementById('zoom-in');
const zoomOutBtn = document.getElementById('zoom-out');

let currentImages = [];
let currentImageIndex = 0;
let currentFolderPath = '';
let zoomLevel = 1;

selectFolderBtn.addEventListener('click', async () => {
    currentFolderPath = await window.electronAPI.selectFolder();
    if (currentFolderPath) {
        currentImages = await window.electronAPI.getImages(currentFolderPath);
        if (currentImages.length > 0) {
            currentImageIndex = 0;
            displayImage();
        }
    }
});

async function displayImage() {
    if (currentImages.length > 0) {
        const imagePath = `${currentFolderPath}/${currentImages[currentImageIndex]}`;
        const imageData = await window.electronAPI.getImageData(imagePath);
        if (imageData) {
            imageDisplay.src = `data:image/jpeg;base64,${imageData}`;
        }
    }
}

prevImageBtn.addEventListener('click', () => {
    if (currentImages.length > 0) {
        currentImageIndex = (currentImageIndex - 1 + currentImages.length) % currentImages.length;
        displayImage();
        zoomLevel = 1;
    }
});

nextImageBtn.addEventListener('click', () => {
    if (currentImages.length > 0) {
        currentImageIndex = (currentImageIndex + 1) % currentImages.length;
        displayImage();
        zoomLevel = 1;
    }
});

imageContainer.addEventListener('wheel', (event) => {
    event.preventDefault();
    const delta = event.deltaY;
    if (delta > 0) {
        zoomLevel += 0.1;
    } else {
        zoomLevel = Math.max(0.1, zoomLevel - 0.1);
    }
    imageDisplay.style.transform = `scale(${zoomLevel})`;
});

zoomInBtn.addEventListener('click', () => {
    zoomLevel += 0.1;
    imageDisplay.style.transform = `scale(${zoomLevel})`;
});

zoomOutBtn.addEventListener('click', () => {
    zoomLevel = Math.max(0.1, zoomLevel - 0.1);
    imageDisplay.style.transform = `scale(${zoomLevel})`;
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
        prevImageBtn.click();
    } else if (event.key === 'ArrowRight') {
        nextImageBtn.click();
    }
});

document.addEventListener('dragover', (e) => {
    e.preventDefault();
    e.stopPropagation();
});

document.addEventListener('drop', async (e) => {
    e.preventDefault();
    e.stopPropagation();

    const files = [...e.dataTransfer.files];
    const imageFiles = files.filter(file => {
        const extension = file.name.split('.').pop().toLowerCase();
        return ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'arw', 'cr2', 'cr3'].includes(extension);
    });

    if (imageFiles.length > 0) {
        currentImages = imageFiles.map(f => f.name);
        // We need to get the folder path from the first image
        const firstImagePath = imageFiles[0].path;
        currentFolderPath = firstImagePath.substring(0, firstImagePath.lastIndexOf('/'));
        currentImageIndex = 0;
        displayImage();
    }
});
