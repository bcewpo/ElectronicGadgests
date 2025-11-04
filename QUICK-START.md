# Quick Start Guide

## 🚀 Getting Started in 3 Steps

### Step 1: Add Your Images
1. Place images in `assets/images/` folder:
   - `hero.jpg` - For homepage
   - `image1.jpg`, `image2.jpg`, `image3.jpg` - For lazy loading
   - `sample.jpg`, `sample.webp` - For format comparison

### Step 2: Add Your Videos (Optional)
1. Place videos in `assets/videos/` folder:
   - `demo.mp4` - For lazy loading demo

### Step 3: Run the Project
```bash
# Option 1: Simple HTTP server
python -m http.server 8000

# Option 2: Node.js serve
npx serve

# Option 3: PHP server
php -S localhost:8000
```

Then open: `http://localhost:8000`

## 📋 All Performance Techniques Covered

✅ **1. Minification** - See `minification.html`  
✅ **2. Bundling** - See `css/minified/` and `js/bundled/`  
✅ **3. Lazy Loading** - See `lazy-loading.html`  
✅ **4. Modern Image Formats** - See `image-formats.html`  
✅ **5. HTTP/2 & HTTP/3** - See `docs/http-config.md`  
✅ **6. CDN Setup** - See `docs/cdn-setup.md`  
✅ **7. Mobile-First** - See `mobile-first.html`  
✅ **8. Touch Gestures** - See `mobile-first.html#gestures`  
✅ **9. Performance Testing** - See `performance-test.html`  
✅ **10. Prefetching & Critical CSS** - Implemented in all HTML files

## 🎯 Key Features

- **Performance-focused:** All optimizations demonstrated
- **Template-ready:** Easy to customize with your content
- **Local assets:** Uses images from folder (not external URLs)
- **Real metrics:** Performance tracking built-in
- **Mobile-optimized:** Touch gestures and responsive design

## 📊 Expected Performance

After adding your images and deploying:
- **Load Time:** < 1.5s
- **LCP:** < 2.5s
- **FCP:** < 1.8s
- **CLS:** < 0.1

## 🔧 Customization

1. **Text Content:** Edit HTML files directly
2. **Styling:** Modify `css/main.css`
3. **Metrics:** Update values in JavaScript files
4. **Colors:** Change CSS variables in stylesheets

## 📖 Documentation

- Full README: `README.md`
- HTTP Config: `docs/http-config.md`
- CDN Setup: `docs/cdn-setup.md`
- Image Guide: `assets/images/README.md`
- Video Guide: `assets/videos/README.md`

## ✅ Next Steps

1. Add your images to `assets/images/`
2. Customize text content in HTML files
3. Run performance tests
4. Deploy to production with CDN
5. Monitor performance metrics

---

**Ready to use!** Just add your images and start customizing.
