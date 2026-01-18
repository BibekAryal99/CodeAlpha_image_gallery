// Sample image data
const imageData = [
    { id: 1, src: 'https://picsum.photos/400/400?random=1', category: 'nature', caption: 'Beautiful landscape' },
    { id: 2, src: 'https://picsum.photos/400/400?random=2', category: 'food', caption: 'Delicious meal' },
    { id: 3, src: 'https://picsum.photos/400/400?random=3', category: 'travel', caption: 'Travel destination' },
    { id: 4, src: 'https://picsum.photos/400/400?random=4', category: 'people', caption: 'Portrait photography' },
    { id: 5, src: 'https://picsum.photos/400/400?random=5', category: 'nature', caption: 'Mountain view' },
    { id: 6, src: 'https://picsum.photos/400/400?random=6', category: 'food', caption: 'Gourmet dish' },
    { id: 7, src: 'https://picsum.photos/400/400?random=7', category: 'travel', caption: 'City skyline' },
    { id: 8, src: 'https://picsum.photos/400/400?random=8', category: 'people', caption: 'Group of friends' },
    { id: 9, src: 'https://picsum.photos/400/400?random=9', category: 'nature', caption: 'Ocean waves' },
    { id: 10, src: 'https://picsum.photos/400/400?random=10', category: 'food', caption: 'Fresh ingredients' },
    { id: 11, src: 'https://picsum.photos/400/400?random=11', category: 'travel', caption: 'Historic landmark' },
    { id: 12, src: 'https://picsum.photos/400/400?random=12', category: 'people', caption: 'Candid moment' }
];

let currentIndex = 0;
let filteredImages = [...imageData];

// DOM elements
const gallery = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const closeLightbox = document.getElementById('closeLightbox');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const imageCaption = document.getElementById('imageCaption');
const filterBtns = document.querySelectorAll('.filter-btn');

// Initialize gallery
function initGallery() {
    renderGallery(filteredImages);
    setupEventListeners();
}

// Render gallery with images
function renderGallery(images) {
    gallery.innerHTML = '';

    images.forEach((image, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.dataset.index = index;

        galleryItem.innerHTML = `
            <img src="${image.src}" alt="${image.caption}">
            <div class="overlay">
                <div class="caption">${image.caption}</div>
            </div>
        `;

        gallery.appendChild(galleryItem);
    });

    // Add click event to gallery items
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            const index = parseInt(item.dataset.index);
            openLightbox(index);
        });
    });
}

// Open lightbox with specific image
function openLightbox(index) {
    currentIndex = index;
    updateLightbox();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

// Update lightbox content
function updateLightbox() {
    const image = filteredImages[currentIndex];
    lightboxImage.src = image.src;
    imageCaption.textContent = image.caption;
}

// Close lightbox
function closeLightboxFunc() {
    lightbox.classList.remove('active');
    document.body.style.overflow = ''; // Re-enable scrolling
}

// Navigate to next image in lightbox
function nextImage() {
    currentIndex = (currentIndex + 1) % filteredImages.length;
    updateLightbox();
}

// Navigate to previous image in lightbox
function prevImage() {
    currentIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    updateLightbox();
}

// Filter images by category
function filterImages(category) {
    if (category === 'all') {
        filteredImages = [...imageData];
    } else {
        filteredImages = imageData.filter(image => image.category === category);
    }

    renderGallery(filteredImages);

    // Update active filter button
    filterBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === category) {
            btn.classList.add('active');
        }
    });
}

// Set up event listeners
function setupEventListeners() {
    // Close lightbox when clicking on close button or outside the image
    closeLightbox.addEventListener('click', closeLightboxFunc);

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightboxFunc();
        }
    });

    // Navigation buttons
    nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        nextImage();
    });

    prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        prevImage();
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;

        if (e.key === 'Escape') {
            closeLightboxFunc();
        } else if (e.key === 'ArrowRight') {
            nextImage();
        } else if (e.key === 'ArrowLeft') {
            prevImage();
        }
    });

    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterImages(btn.dataset.filter);
        });
    });
}

// Initialize the gallery when the page loads
document.addEventListener('DOMContentLoaded', initGallery);