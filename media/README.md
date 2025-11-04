# Media Folder

This folder contains images and videos for your blog posts.

## Structure

```
media/
├── images/     # Place your blog post images here
└── videos/     # Place your blog post videos here
```

## How to Use

1. **Adding Images:**
   - Place your image files in the `images/` folder
   - Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`
   - For best performance, use WebP format when possible
   - Recommended image sizes:
     - Featured images: 800x450px or 1200x675px
     - Thumbnail images: 400x225px

2. **Adding Videos:**
   - Place your video files in the `videos/` folder
   - Supported formats: `.mp4`, `.webm`, `.ogg`
   - For best performance, use MP4 format (H.264 codec)

## Referencing Media in Your Code

When updating blog posts in `scripts/main.js`, reference images/videos like this:

```javascript
{
    image: "media/images/your-image.jpg",
    imageWebP: "media/images/your-image.webp",
    video: "media/videos/your-video.mp4"
}
```

## Performance Tips

- Compress images before adding them (use tools like TinyPNG or ImageOptim)
- Use WebP format for better compression
- For videos, keep file sizes reasonable (under 10MB for web)
- Consider using CDN for production deployment

## Example Files

You can add placeholder images or videos here to test the blog functionality.
