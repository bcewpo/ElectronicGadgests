// Blog data - in production, this would come from an API
// Make it globally available for blog-post.js
window.blogPosts = [
    {
        id: 1,
        title: "Exploring the Hidden Beaches of Bali",
        category: "Travel",
        excerpt: "Discover the most stunning and secluded beaches in Bali that most tourists never get to see. From secret coves to pristine white sand shores...",
        author: "Sarah Johnson",
        date: "2024-01-15",
        image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800&q=80",
        imageWebP: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800&q=80",
        content: `<p>Bali, known as the Island of the Gods, offers more than just popular tourist destinations. In this journey, we explore hidden gems that showcase the true natural beauty of this Indonesian paradise.</p>
        
        <h2>Finding Secret Spots</h2>
        <p>Our adventure began at sunrise, when we set out to find beaches untouched by mass tourism. The journey required a combination of local knowledge and adventurous spirit.</p>
        
        <blockquote>"The best beaches aren't always the ones in the guidebooks" - Local Guide</blockquote>
        
        <h2>Top Hidden Beaches</h2>
        <h3>1. Nusa Penida Secret Beaches</h3>
        <p>These secluded spots require a bit of hiking, but the crystal-clear waters and dramatic cliffs make it absolutely worth the effort. The underwater world here is teeming with marine life.</p>
        
        <h3>2. Blue Lagoon Beach</h3>
        <p>Located on the eastern coast, this beach offers incredible snorkeling opportunities. The coral reefs are vibrant and full of colorful fish.</p>
        
        <p>As the sun set on our final day, we reflected on how these hidden beaches represent the true spirit of Bali - beautiful, authentic, and waiting to be discovered.</p>`
    },
    {
        id: 2,
        title: "Mountain Adventures in the Swiss Alps",
        category: "Adventure",
        excerpt: "A thrilling journey through the Swiss Alps, covering mountain peaks, alpine lakes, and breathtaking hiking trails that will leave you in awe...",
        author: "Michael Chen",
        date: "2024-01-10",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
        imageWebP: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
        content: `<p>The Swiss Alps represent one of the most magnificent mountain ranges in the world. This adventure takes us through some of the most scenic and challenging trails.</p>
        
        <h2>The Journey Begins</h2>
        <p>Starting from Interlaken, we began our multi-day trek through some of the highest peaks in Switzerland. The weather was perfect, and the views were absolutely stunning.</p>
        
        <h2>Day 1: Mountain Passes</h2>
        <p>The first day involved crossing several mountain passes, each offering unique perspectives of the alpine landscape. We encountered local wildlife and learned about the region's ecology.</p>
        
        <h2>Day 2: Alpine Lakes</h2>
        <p>The crystal-clear alpine lakes were a highlight. Swimming in these glacial waters was an experience like no other - cold but incredibly refreshing.</p>
        
        <p>This journey through the Swiss Alps was truly transformative, reminding us of nature's incredible power and beauty.</p>`
    },
    {
        id: 3,
        title: "Cultural Immersion in Kyoto",
        category: "Culture",
        excerpt: "Experience the rich cultural heritage of Kyoto, from ancient temples to traditional tea ceremonies, and discover what makes this city so special...",
        author: "Emma Thompson",
        date: "2024-01-05",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80",
        imageWebP: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80",
        content: `<p>Kyoto, the former imperial capital of Japan, is a city where tradition meets modernity. This cultural journey explores the heart of Japanese heritage.</p>
        
        <h2>Ancient Temples</h2>
        <p>Kyoto is home to over 1,600 Buddhist temples and 400 Shinto shrines. We visited several UNESCO World Heritage sites, each with its own unique history and architectural beauty.</p>
        
        <h2>Traditional Tea Ceremony</h2>
        <p>Participating in a traditional tea ceremony was a highlight. The ritual, performed with precision and grace, represents the essence of Japanese culture - attention to detail and respect for tradition.</p>
        
        <h2>Geisha Districts</h2>
        <p>Walking through the historic geisha districts of Gion and Pontocho was like stepping back in time. The traditional architecture and atmosphere were mesmerizing.</p>
        
        <p>Kyoto offers a unique window into Japan's past while embracing its future, making it an unforgettable destination for cultural enthusiasts.</p>`
    },
    {
        id: 4,
        title: "Safari Experience in the Serengeti",
        category: "Wildlife",
        excerpt: "Witness the Great Migration and encounter Africa's Big Five in their natural habitat. An unforgettable wildlife adventure in Tanzania's Serengeti...",
        author: "David Williams",
        date: "2023-12-28",
        image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80",
        imageWebP: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80",
        content: `<p>The Serengeti National Park offers one of the world's most spectacular wildlife viewing experiences. This safari adventure was nothing short of extraordinary.</p>
        
        <h2>The Great Migration</h2>
        <p>Witnessing the Great Migration was the highlight of our trip. Over 1.5 million wildebeest and hundreds of thousands of zebras migrate across the plains, creating one of nature's greatest spectacles.</p>
        
        <h2>Encountering the Big Five</h2>
        <p>Over the course of our safari, we were fortunate to encounter all of Africa's Big Five: lions, leopards, elephants, rhinos, and buffalo. Each sighting was thrilling and humbling.</p>
        
        <h2>Balloon Safari</h2>
        <p>Starting our day with a hot air balloon ride over the Serengeti provided a unique perspective of the landscape. The sunrise views were absolutely breathtaking.</p>
        
        <p>The Serengeti experience reminds us of the importance of conservation and the incredible diversity of life on our planet.</p>`
    },
    {
        id: 5,
        title: "Northern Lights in Iceland",
        category: "Nature",
        excerpt: "Chasing the Aurora Borealis across Iceland's dramatic landscapes. From Reykjavik to the remote highlands, discover the best spots to witness this natural phenomenon...",
        author: "Lisa Anderson",
        date: "2023-12-20",
        image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80",
        imageWebP: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80",
        content: `<p>Iceland, the land of fire and ice, offers one of the world's best locations to witness the Aurora Borealis. This journey combines natural wonders with celestial displays.</p>
        
        <h2>Planning the Trip</h2>
        <p>Timing is crucial for Northern Lights viewing. We visited during the optimal months, when longer nights and clearer skies increase the chances of witnessing this spectacular phenomenon.</p>
        
        <h2>Best Viewing Spots</h2>
        <p>We explored multiple locations, from the famous Thingvellir National Park to remote locations away from light pollution. Each location offered unique perspectives of the dancing lights.</p>
        
        <h2>The Experience</h2>
        <p>Seeing the Northern Lights in person is indescribable. The vibrant greens, purples, and blues dancing across the sky create a memory that lasts a lifetime.</p>
        
        <p>Iceland's combination of stunning landscapes and celestial displays makes it a must-visit destination for nature and photography enthusiasts.</p>`
    },
    {
        id: 6,
        title: "Food Tour Through Italy",
        category: "Food",
        excerpt: "A culinary journey through Italy's most famous regions, sampling authentic dishes, learning from local chefs, and discovering the secrets of Italian cuisine...",
        author: "James Rodriguez",
        date: "2023-12-15",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
        imageWebP: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
        content: `<p>Italy is a food lover's paradise, with each region offering unique culinary traditions and flavors. This food tour takes us from north to south.</p>
        
        <h2>Northern Italy: Rich Flavors</h2>
        <p>Starting in Milan and Venice, we explored the rich, buttery flavors of Northern Italian cuisine. Risottos, polentas, and rich pasta dishes were highlights.</p>
        
        <h2>Central Italy: Classic Dishes</h2>
        <p>Florence and Rome introduced us to classic dishes like carbonara, cacio e pepe, and authentic pizza. Cooking classes with local chefs were unforgettable experiences.</p>
        
        <h2>Southern Italy: Fresh and Simple</h2>
        <p>The Amalfi Coast and Sicily showcased the fresh, simple flavors of Southern Italian cooking. Fresh seafood, tomatoes, and herbs created dishes that were both simple and spectacular.</p>
        
        <p>This culinary journey through Italy was a reminder of how food connects us to culture, history, and each other.</p>`
    },
    {
        id: 7,
        title: "Desert Adventure in Morocco",
        category: "Adventure",
        excerpt: "An epic journey through the Sahara Desert, including camel treks, overnight camping under the stars, and visits to ancient Berber villages...",
        author: "Sophie Martin",
        date: "2023-12-10",
        image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&q=80",
        imageWebP: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&q=80",
        content: `<p>The Sahara Desert in Morocco offers an adventure like no other. This journey takes us deep into the desert, far from civilization, to experience true tranquility.</p>
        
        <h2>Camel Trekking</h2>
        <p>Our adventure began with a camel trek into the heart of the Sahara. Riding these gentle creatures through the dunes was both challenging and incredibly peaceful.</p>
        
        <h2>Berber Culture</h2>
        <p>Staying in Berber camps and visiting traditional villages provided insight into a way of life that has remained largely unchanged for centuries. The hospitality was extraordinary.</p>
        
        <h2>Desert Nights</h2>
        <p>Sleeping under the stars in the desert was magical. The lack of light pollution meant we could see the Milky Way in all its glory. The silence was profound and meditative.</p>
        
        <p>The Sahara Desert experience taught us about simplicity, resilience, and the incredible beauty of our planet's most extreme landscapes.</p>`
    },
    {
        id: 8,
        title: "Coastal Road Trip in Australia",
        category: "Travel",
        excerpt: "Driving along Australia's stunning coastline from Sydney to Melbourne, discovering hidden beaches, charming coastal towns, and world-class surfing spots...",
        author: "Tom Wilson",
        date: "2023-12-05",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
        imageWebP: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
        content: `<p>Australia's coastline is one of the world's most spectacular drives. This road trip takes us along the stunning route from Sydney to Melbourne.</p>
        
        <h2>The Great Ocean Road</h2>
        <p>The famous Great Ocean Road offers breathtaking views at every turn. We stopped at numerous lookout points to admire the dramatic cliffs and ocean vistas.</p>
        
        <h2>Coastal Towns</h2>
        <p>Small coastal towns along the way offered charming accommodations and delicious local seafood. Each town had its own unique character and history.</p>
        
        <h2>Wildlife Encounters</h2>
        <p>Kangaroos, koalas, and colorful birds were regular sights along our journey. The diverse wildlife added to the adventure.</p>
        
        <p>This coastal road trip showcased Australia's natural beauty and reminded us why road trips are such a wonderful way to explore a country.</p>`
    }
];

// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            const isExpanded = navMenu.classList.contains('active');
            navToggle.setAttribute('aria-expanded', isExpanded);
        });
    }
    
    // Load featured posts on homepage
    if (document.getElementById('featuredPosts')) {
        loadFeaturedPosts();
    }
    
    // Load all posts on homepage
    if (document.getElementById('postsGrid')) {
        loadPosts();
    }
});

// Load featured posts (first 3)
function loadFeaturedPosts() {
    const featuredContainer = document.getElementById('featuredPosts');
    const featured = blogPosts.slice(0, 3);
    
    featuredContainer.innerHTML = featured.map(post => createPostCard(post)).join('');
    
    // Initialize lazy loading for featured posts
    initializeLazyLoading();
}

// Load all posts
let currentPage = 0;
const postsPerPage = 6;

function loadPosts() {
    const postsContainer = document.getElementById('postsGrid');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    
    const startIndex = currentPage * postsPerPage;
    const endIndex = startIndex + postsPerPage;
    const postsToLoad = blogPosts.slice(startIndex, endIndex);
    
    if (postsToLoad.length === 0) {
        if (loadMoreBtn) {
            loadMoreBtn.style.display = 'none';
        }
        return;
    }
    
    postsToLoad.forEach(post => {
        const postCard = createPostCard(post);
        if (postsContainer) {
            postsContainer.insertAdjacentHTML('beforeend', postCard);
        }
    });
    
    currentPage++;
    
    // Check if there are more posts to load
    if (endIndex >= blogPosts.length && loadMoreBtn) {
        loadMoreBtn.style.display = 'none';
    }
    
    // Initialize lazy loading for newly loaded posts
    initializeLazyLoading();
}

// Create post card HTML
function createPostCard(post) {
    const date = new Date(post.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    return `
        <article class="post-card" onclick="window.location.href='blog-post.html?id=${post.id}'">
            <div class="post-card-image-wrapper">
                <picture>
                    <source srcset="${post.imageWebP}" type="image/webp">
                    <img 
                        src="${post.image}" 
                        alt="${post.title}"
                        class="post-card-image lazy"
                        loading="lazy"
                        data-src="${post.image}"
                        data-src-webp="${post.imageWebP}"
                    >
                </picture>
            </div>
            <div class="post-card-content">
                <span class="post-card-category">${post.category}</span>
                <h2 class="post-card-title">${post.title}</h2>
                <p class="post-card-excerpt">${post.excerpt}</p>
                <div class="post-card-meta">
                    <div class="post-card-author">
                        <span>👤</span>
                        <span>${post.author}</span>
                    </div>
                    <div class="post-card-date">${date}</div>
                </div>
            </div>
        </article>
    `;
}

// Load more button event listener
document.addEventListener('DOMContentLoaded', function() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadPosts);
    }
});

// Section title styling
const sectionTitles = document.querySelectorAll('.section-title');
sectionTitles.forEach(title => {
    if (!title.style.fontSize) {
        title.style.fontSize = '2rem';
        title.style.fontWeight = '700';
        title.style.marginBottom = '2rem';
        title.style.color = 'var(--text-primary)';
    }
});
