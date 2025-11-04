# Images Folder

Place your images here for use in the performance demo.

## Required Images

### For Homepage (`index.html`)
- `hero.jpg` - Hero image (recommended: 1200x675px)

### For Lazy Loading Demo (`lazy-loading.html`)
- `hero.jpg` - Above the fold image
- `image1.jpg` - First lazy loaded image
- `image2.jpg` - Second lazy loaded image
- `image3.jpg` - Third lazy loaded image

### For Image Formats Demo (`image-formats.html`)
- `sample.jpg` - JPEG version
- `sample.png` - PNG version
- `sample.webp` - WebP version (recommended)
- `sample.avif` - AVIF version (optional, newer format)

## Image Optimization Tips

1. **Compress images** before adding:
   - Use tools like TinyPNG, ImageOptim, or Squoosh
   - Target file sizes: < 200KB for large images

2. **Multiple formats:**
   - Create WebP versions for better compression
   - Keep originals as fallbacks

3. **Responsive images:**
   - Provide multiple sizes for different screen sizes
   - Use `srcset` attribute for responsive images

4. **Naming convention:**
   - Use lowercase
   - Use hyphens instead of spaces
   - Be descriptive: `hero-image.jpg` not `img1.jpg`

## Example Image Sizes

- Hero images: 1200x675px (16:9 aspect ratio)
- Thumbnails: 400x225px
- Gallery images: 800x600px

## Tools for Conversion

- **To WebP:** [Squoosh.app](https://squoosh.app/)
- **To AVIF:** [Squoosh.app](https://squoosh.app/) or `avifenc`
- **Compression:** [TinyPNG](https://tinypng.com/), [ImageOptim](https://imageoptim.com/)

Add your images to this folder and they will automatically be used in the demos.
