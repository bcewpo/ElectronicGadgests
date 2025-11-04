const products = [
    { id: 1, name: 'Smartphone Pro', price: 699, image: 'https://via.placeholder.com/300x200?text=Smartphone+Pro' },
    { id: 2, name: 'Wireless Earbuds', price: 129, image: 'https://via.placeholder.com/300x200?text=Wireless+Earbuds' },
    { id: 3, name: 'Smart Watch', price: 299, image: 'https://via.placeholder.com/300x200?text=Smart+Watch' },
    { id: 4, name: 'Laptop Ultra', price: 1299, image: 'https://via.placeholder.com/300x200?text=Laptop+Ultra' },
    { id: 5, name: 'Tablet Max', price: 499, image: 'https://via.placeholder.com/300x200?text=Tablet+Max' },
    { id: 6, name: 'Gaming Mouse', price: 79, image: 'https://via.placeholder.com/300x200?text=Gaming+Mouse' }
];

function init() {
    renderProducts();
    setupMenu();
    setupContactForm();
    setupSmoothScroll();
}

function renderProducts() {
    const grid = document.getElementById('productGrid');
    if (!grid) return;
    
    grid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            <h3>${product.name}</h3>
            <div class="price">$${product.price}</div>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
    `).join('');
}

function setupMenu() {
    const menuBtn = document.querySelector('.menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuBtn && navMenu) {
        menuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
}

function setupContactForm() {
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            form.reset();
        });
    }
}

function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
            const navMenu = document.querySelector('.nav-menu');
            if (navMenu) navMenu.classList.remove('active');
        });
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (product) {
        alert(`${product.name} added to cart!`);
    }
}

document.addEventListener('DOMContentLoaded', init);

