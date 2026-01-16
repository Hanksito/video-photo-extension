// Content script - runs on every page
// This script can be used for future enhancements like automatic detection

console.log('Media Downloader content script loaded');

// Listen for messages from the popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'scanMedia') {
        const media = scanPageForMedia();
        sendResponse({ media: media });
    }
    return true;
});

// Function to scan the page for media (can be called from popup)
function scanPageForMedia() {
    const media = [];

    // Find all images
    const images = document.querySelectorAll('img');
    images.forEach((img, index) => {
        const src = img.src || img.dataset.src;
        if (src && src.startsWith('http') && !src.includes('data:image')) {
            media.push({
                type: 'image',
                url: src,
                width: img.naturalWidth || img.width,
                height: img.naturalHeight || img.height,
                alt: img.alt || `image-${index + 1}`
            });
        }
    });

    // Find all videos
    const videos = document.querySelectorAll('video');
    videos.forEach((video, index) => {
        const src = video.src || (video.querySelector('source') && video.querySelector('source').src);
        if (src && src.startsWith('http')) {
            media.push({
                type: 'video',
                url: src,
                width: video.videoWidth || video.width,
                height: video.videoHeight || video.height,
                alt: `video-${index + 1}`
            });
        }
    });

    return media;
}
