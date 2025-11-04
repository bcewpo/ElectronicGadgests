# Videos Folder

Place your video files here for use in the lazy loading demo.

## Required Videos

### For Lazy Loading Demo (`lazy-loading.html`)
- `demo.mp4` - Demo video (will be lazy loaded)

## Video Optimization Tips

1. **Format:**
   - Use MP4 with H.264 codec for best compatibility
   - Provide WebM version as fallback (optional)

2. **Compression:**
   - Keep file sizes reasonable (< 10MB for web)
   - Use tools like HandBrake or FFmpeg for compression

3. **Dimensions:**
   - Recommended: 1280x720px (720p) or 1920x1080px (1080p)
   - Consider smaller sizes for mobile optimization

4. **Duration:**
   - Keep videos short (< 30 seconds) for web
   - Longer videos should have autoplay disabled

## Video Attributes

When using videos, include these attributes:
- `controls` - Show video controls
- `loading="lazy"` - Lazy load video
- `preload="metadata"` - Only load metadata, not full video
- `poster="thumbnail.jpg"` - Show thumbnail before play

## Example Implementation

```html
<video 
    controls
    loading="lazy"
    preload="metadata"
    poster="assets/images/video-thumb.jpg">
    <source src="assets/videos/demo.mp4" type="video/mp4">
    <source src="assets/videos/demo.webm" type="video/webm">
    Your browser does not support the video tag.
</video>
```

Add your videos to this folder and they will be used in the lazy loading demonstration.
