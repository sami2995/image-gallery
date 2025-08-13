const galleryData = [
    { 
        src: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80', 
        category: 'nature', 
        caption: 'Beautiful Nature Scene' 
    },
    { 
        src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80', 
        category: 'nature', 
        caption: 'Mountain Landscape' 
    },
    { 
        src: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80', 
        category: 'architecture', 
        caption: 'Modern Architecture' 
    },
    { 
        src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80', 
        category: 'people', 
        caption: 'Portrait Photography' 
    },
    { 
        src: 'https://images.unsplash.com/photo-1448375240586-882707db888b?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80', 
        category: 'nature', 
        caption: 'Dense Forest' 
    },
    { 
        src: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80', 
        category: 'nature', 
        caption: 'Mountain' 
    },
    { 
        src: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80', 
        category: 'architecture', 
        caption: 'City Skyline' 
    },
    { 
        src: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80', 
        category: 'people', 
        caption: 'Woman Portrait' 
    },
    { 
        src: 'https://images.unsplash.com/photo-1476231682828-37e571bc172f?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80', 
        category: 'nature', 
        caption: 'Serene Lake' 
    },
    { 
        src: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80', 
        category: 'architecture', 
        caption: 'Beach' 
    },
   { 
        src: 'https://images.unsplash.com/photo-1530841377377-3ff06c0ca713?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80', 
        category: 'architecture', 
        caption: 'Gothic Cathedral' 
    },
    { 
        src: 'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80', 
        category: 'nature', 
        caption: 'Majestic Waterfall' 
    }
];

        // DOM elements
        const gallery = document.querySelector('.gallery');
        const filterButtons = document.querySelectorAll('.filter-btn');
        const lightbox = document.querySelector('.lightbox');
        const lightboxImage = document.querySelector('.lightbox-image');
        const lightboxCaption = document.querySelector('.lightbox-caption');
        const closeBtn = document.querySelector('.close-btn');
        const prevBtn = document.querySelector('.prev-btn');
        const nextBtn = document.querySelector('.next-btn');

        // Current image index for lightbox navigation
        let currentImageIndex = 0;

        // Initialize the gallery
        function initGallery() {
            gallery.innerHTML = '';
            galleryData.forEach((item, index) => {
                const galleryItem = document.createElement('div');
                galleryItem.className = `gallery-item ${item.category}`;
                galleryItem.dataset.index = index;
                
                galleryItem.innerHTML = `
                    <img src="${item.src}" alt="${item.caption}" class="gallery-image">
                    <div class="image-caption">${item.caption}</div>
                `;
                
                galleryItem.addEventListener('click', () => openLightbox(index));
                gallery.appendChild(galleryItem);
            });
        }

        // Filter gallery items
        function filterGallery(category) {
            const items = document.querySelectorAll('.gallery-item');
            
            items.forEach(item => {
                if (category === 'all' || item.classList.contains(category)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        }

        // Open lightbox with selected image
        function openLightbox(index) {
            currentImageIndex = parseInt(index);
            const item = galleryData[currentImageIndex];
            
            lightboxImage.src = item.src;
            lightboxImage.alt = item.caption;
            lightboxCaption.textContent = item.caption;
            
            lightbox.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }

        // Close lightbox
        function closeLightbox() {
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto';
        }

        // Navigate to previous image
        function showPrevImage() {
            currentImageIndex = (currentImageIndex - 1 + galleryData.length) % galleryData.length;
            const item = galleryData[currentImageIndex];
            
            lightboxImage.src = item.src;
            lightboxImage.alt = item.caption;
            lightboxCaption.textContent = item.caption;
        }

        // Navigate to next image
        function showNextImage() {
            currentImageIndex = (currentImageIndex + 1) % galleryData.length;
            const item = galleryData[currentImageIndex];
            
            lightboxImage.src = item.src;
            lightboxImage.alt = item.caption;
            lightboxCaption.textContent = item.caption;
        }

        // Event listeners
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                filterGallery(button.dataset.filter);
            });
        });

        closeBtn.addEventListener('click', closeLightbox);
        prevBtn.addEventListener('click', showPrevImage);
        nextBtn.addEventListener('click', showNextImage);

        // Close lightbox when clicking outside the image
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (lightbox.style.display === 'flex') {
                if (e.key === 'Escape') {
                    closeLightbox();
                } else if (e.key === 'ArrowLeft') {
                    showPrevImage();
                } else if (e.key === 'ArrowRight') {
                    showNextImage();
                }
            }
        });

        // Initialize the gallery on page load
        window.addEventListener('DOMContentLoaded', initGallery);
    