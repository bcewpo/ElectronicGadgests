// Main JavaScript - Performance focused
// Uses efficient DOM manipulation and event delegation

// Performance tracking
const perfTracker = {
    startTimes: {},
    
    start(label) {
        this.startTimes[label] = performance.now();
    },
    
    end(label) {
        if (this.startTimes[label]) {
            const duration = performance.now() - this.startTimes[label];
            console.log(`${label}: ${duration.toFixed(2)}ms`);
            return duration;
        }
        return 0;
    }
};

// Initialize performance tracking
perfTracker.start('pageLoad');

// DOM ready handler
document.addEventListener('DOMContentLoaded', function() {
    perfTracker.end('pageLoad');
    
    // Initialize components
    initializeNavigation();
    initializeMetrics();
    initializeLazyLoading();
    
    perfTracker.start('initialization');
    setTimeout(() => {
        perfTracker.end('initialization');
    }, 100);
});

// Navigation handler with event delegation
function initializeNavigation() {
    const nav = document.querySelector('nav');
    if (nav) {
        nav.addEventListener('click', function(e) {
            if (e.target.tagName === 'A') {
                // Smooth scroll for anchor links
                const href = e.target.getAttribute('href');
                if (href.startsWith('#')) {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth' });
                    }
                }
            }
        });
    }
}

// Calculate and display metrics
function initializeMetrics() {
    // Simulate metrics calculation
    setTimeout(() => {
        updateMetric('beforeSize', '125');
        updateMetric('afterSize', '45');
        updateMetric('reduction', '64');
        
        updateMetric('initialLoad', '3200');
        updateMetric('withLazy', '1200');
        updateMetric('improvement', '62');
        
        updateMetric('jpegSize', '180');
        updateMetric('webpSize', '85');
        updateMetric('savings', '53');
    }, 500);
}

function updateMetric(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = value;
    }
}

// Lazy loading initialization
function initializeLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    loadImage(img);
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px'
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    } else {
        // Fallback for older browsers
        document.querySelectorAll('img[data-src]').forEach(img => {
            loadImage(img);
        });
    }
}

function loadImage(img) {
    const src = img.getAttribute('data-src');
    if (src) {
        img.src = src;
        img.classList.add('loaded');
    }
}

// Export for use in other scripts
window.perfTracker = perfTracker;
