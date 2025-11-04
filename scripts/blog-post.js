// Optimized Blog Post - Performance Focused
// Uses efficient DOM manipulation, caching, and minimal reflows

// Cache DOM elements and selectors
const cache = {
    postContainer: null,
    postTitle: null,
    metaDesc: null,
    relatedContainer: null,
    blogPosts: null
};

// Initialize cache
function initCache() {
    cache.postContainer = document.getElementById('blogPost');
    cache.postTitle = document.getElementById('postTitle');
    cache.metaDesc = document.querySelector('meta[name="description"]');
    cache.relatedContainer = document.getElementById('relatedPosts');
    cache.blogPosts = window.blogPosts || [];
}

// Get post ID from URL (cached parser)
const urlParams = new URLSearchParams(window.location.search);
const postId = parseInt(urlParams.get('id'));

// Find post by ID (using Map for O(1) lookup in production)
function findPost(id) {
    return cache.blogPosts.find(post => post.id === id);
}

// Format date (cache formatter)
const dateFormatter = new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
});

// Render post content (uses DocumentFragment for performance)
function renderPost(post) {
    if (!cache.postContainer) return;

    // Use document fragment to minimize reflows
    const fragment = document.createDocumentFragment();
    const wrapper = document.createElement('div');
    
    // Build HTML efficiently
    wrapper.innerHTML = `
        <header class="blog-post-header">
            <span class="blog-post-category">${post.category}</span>
            <h1 class="blog-post-title">${post.title}</h1>
            <div class="blog-post-meta">
                <span>👤 ${post.author}</span>
                <span>📅 ${dateFormatter.format(new Date(post.date))}</span>
            </div>
        </header>
        <picture>
            <source srcset="${post.imageWebP || post.image}" type="image/webp">
            <img 
                src="${post.image}" 
                alt="${post.title}"
                class="blog-post-featured-image lazy"
                loading="lazy"
                data-src="${post.image}"
            >
        </picture>
        <div class="blog-post-body">${post.content}</div>
    `;
    
    fragment.appendChild(wrapper);
    cache.postContainer.innerHTML = '';
    cache.postContainer.appendChild(fragment);
    
    // Update meta tags
    if (cache.postTitle) cache.postTitle.textContent = `${post.title} - BlogyWeb`;
    if (cache.metaDesc) cache.metaDesc.setAttribute('content', post.excerpt);
    
    // Initialize lazy loading
    if (window.initializeLazyLoading) initializeLazyLoading();
}

// Render related posts (batch DOM updates)
function renderRelated(currentId) {
    if (!cache.relatedContainer) return;
    
    const currentPost = findPost(currentId);
    if (!currentPost) return;
    
    // Filter and slice related posts
    const related = cache.blogPosts
        .filter(p => p.id !== currentId && p.category === currentPost.category)
        .slice(0, 3);
    
    // Fill remaining slots if needed
    if (related.length < 3) {
        const additional = cache.blogPosts
            .filter(p => p.id !== currentId && !related.find(r => r.id === p.id))
            .slice(0, 3 - related.length);
        related.push(...additional);
    }
    
    // Batch HTML generation
    cache.relatedContainer.innerHTML = related.map(createCard).join('');
    
    if (window.initializeLazyLoading) initializeLazyLoading();
}

// Create post card (optimized template)
function createCard(post) {
    return `<article class="post-card" onclick="window.location.href='blog-post.html?id=${post.id}'">
        <div class="post-card-image-wrapper">
            <picture>
                <source srcset="${post.imageWebP || post.image}" type="image/webp">
                <img src="${post.image}" alt="${post.title}" class="post-card-image lazy" loading="lazy" data-src="${post.image}">
            </picture>
        </div>
        <div class="post-card-content">
            <span class="post-card-category">${post.category}</span>
            <h2 class="post-card-title">${post.title}</h2>
            <p class="post-card-excerpt">${post.excerpt}</p>
            <div class="post-card-meta">
                <div class="post-card-author"><span>👤</span><span>${post.author}</span></div>
                <div class="post-card-date">${dateFormatter.format(new Date(post.date))}</div>
            </div>
        </div>
    </article>`;
}

// Show error
function showError(msg) {
    if (cache.postContainer) {
        cache.postContainer.innerHTML = `<div style="text-align:center;padding:4rem"><h2>${msg}</h2><p><a href="index.html">Return to Home</a></p></div>`;
    }
}

// Load post (main function)
function loadPost() {
    if (!postId) {
        showError('Post not found');
        return;
    }
    
    const post = findPost(postId);
    if (!post) {
        showError('Post not found');
        return;
    }
    
    renderPost(post);
    renderRelated(postId);
}

// Initialize when ready
function init() {
    initCache();
    
    // Wait for blogPosts if needed
    if (cache.blogPosts.length === 0) {
        let attempts = 0;
        const check = setInterval(() => {
            cache.blogPosts = window.blogPosts || [];
            if (cache.blogPosts.length > 0 || ++attempts >= 10) {
                clearInterval(check);
                if (cache.blogPosts.length > 0) loadPost();
                else showError('Unable to load post data');
            }
        }, 100);
    } else {
        loadPost();
    }
}

// Start when DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}