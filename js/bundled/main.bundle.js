// Bundled JavaScript - Combined from multiple files
// This demonstrates bundling multiple JS files into one

(function() {
    'use strict';
    
    // Utility functions
    const utils = {
        debounce: function(func, wait) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        },
        throttle: function(func, limit) {
            let inThrottle;
            return function() {
                const args = arguments;
                const context = this;
                if (!inThrottle) {
                    func.apply(context, args);
                    inThrottle = true;
                    setTimeout(() => inThrottle = false, limit);
                }
            };
        }
    };
    
    // Performance tracking
    const perfTracker = {
        start: function(label) {
            this.startTimes = this.startTimes || {};
            this.startTimes[label] = performance.now();
        },
        end: function(label) {
            if (this.startTimes && this.startTimes[label]) {
                const duration = performance.now() - this.startTimes[label];
                console.log(`${label}: ${duration.toFixed(2)}ms`);
                return duration;
            }
            return 0;
        }
    };
    
    // Lazy loading
    function initLazyLoading() {
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        observer.unobserve(img);
                    }
                });
            }, { rootMargin: '50px' });
            
            document.querySelectorAll('img[data-src]').forEach(img => {
                observer.observe(img);
            });
        }
    }
    
    // Initialize when DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initLazyLoading);
    } else {
        initLazyLoading();
    }
    
    // Export for use
    window.utils = utils;
    window.perfTracker = perfTracker;
})();
