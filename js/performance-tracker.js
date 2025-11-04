// Performance Tracker - Measures and logs performance metrics

(function() {
    'use strict';
    
    const metrics = {
        navigationStart: performance.timing.navigationStart,
        domContentLoaded: 0,
        loadComplete: 0,
        firstPaint: 0,
        firstContentfulPaint: 0
    };
    
    // Track DOMContentLoaded
    document.addEventListener('DOMContentLoaded', function() {
        metrics.domContentLoaded = performance.now();
        logMetric('DOMContentLoaded', metrics.domContentLoaded);
    });
    
    // Track window load
    window.addEventListener('load', function() {
        metrics.loadComplete = performance.now();
        logMetric('Load Complete', metrics.loadComplete);
        
        // Calculate total page load time
        if (performance.timing) {
            const pageLoadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
            logMetric('Total Page Load', pageLoadTime + 'ms');
        }
    });
    
    // Track paint metrics using PerformanceObserver
    if ('PerformanceObserver' in window) {
        try {
            const paintObserver = new PerformanceObserver((list) => {
                list.getEntries().forEach((entry) => {
                    if (entry.name === 'first-paint') {
                        metrics.firstPaint = entry.startTime;
                        logMetric('First Paint', entry.startTime.toFixed(2) + 'ms');
                    }
                    if (entry.name === 'first-contentful-paint') {
                        metrics.firstContentfulPaint = entry.startTime;
                        logMetric('First Contentful Paint', entry.startTime.toFixed(2) + 'ms');
                    }
                });
            });
            paintObserver.observe({ entryTypes: ['paint'] });
        } catch (e) {
            console.warn('PerformanceObserver not supported:', e);
        }
    }
    
    // Log metric helper
    function logMetric(label, value) {
        console.log(`[Performance] ${label}: ${value}`);
        
        // Store in sessionStorage for comparison
        const data = {
            label,
            value,
            timestamp: Date.now()
        };
        sessionStorage.setItem(`perf_${label}`, JSON.stringify(data));
    }
    
    // Expose metrics globally
    window.performanceMetrics = metrics;
    
    // Log summary when page is fully loaded
    window.addEventListener('load', function() {
        setTimeout(() => {
            console.log('=== Performance Summary ===');
            console.table(metrics);
        }, 1000);
    });
})();
