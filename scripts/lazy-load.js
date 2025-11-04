// Lazy Loading Implementation for Images
// Uses Intersection Observer API for performance

let imageObserver;

// Initialize lazy loading for images
function initializeLazyLoading() {
    // Check if Intersection Observer is supported
    if (!('IntersectionObserver' in window)) {
        // Fallback: Load all images immediately
        const lazyImages = document.querySelectorAll('img.lazy');
        lazyImages.forEach(img => {
            loadImage(img);
        });
        return;
    }

    // Create intersection observer
    imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                loadImage(img);
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px' // Start loading images 50px before they enter viewport
    });

    // Observe all lazy images
    const lazyImages = document.querySelectorAll('img.lazy');
    lazyImages.forEach(img => {
        imageObserver.observe(img);
    });
}

// Load image with WebP support
function loadImage(img) {
    // Check for WebP support
    if (supportsWebP()) {
        const webpSrc = img.getAttribute('data-src-webp');
        if (webpSrc) {
            img.src = webpSrc;
        } else {
            img.src = img.getAttribute('data-src') || img.src;
        }
    } else {
        img.src = img.getAttribute('data-src') || img.src;
    }

    // Add loaded class for fade-in animation
    img.addEventListener('load', function() {
        img.classList.add('loaded');
    });

    // Fallback for error cases
    img.addEventListener('error', function() {
        img.src = img.getAttribute('data-src') || 'https://via.placeholder.com/800x450?text=Image+Not+Available';
        img.classList.add('loaded');
    });

    // Remove lazy class
    img.classList.remove('lazy');
}

// Check WebP support
function supportsWebP() {
    // Check if already cached
    if (typeof supportsWebP.cached !== 'undefined') {
        return supportsWebP.cached;
    }

    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    
    const result = canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
    supportsWebP.cached = result;
    
    return result;
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeLazyLoading);
} else {
    initializeLazyLoading();
}
