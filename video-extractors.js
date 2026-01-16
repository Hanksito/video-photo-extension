// Platform-specific video extractors for Chrome Media Downloader Extension

// Detect current platform based on URL
function detectPlatform(url) {
    if (url.includes('youtube.com') || url.includes('youtu.be')) return 'youtube';
    if (url.includes('twitter.com') || url.includes('x.com')) return 'twitter';
    if (url.includes('instagram.com')) return 'instagram';
    if (url.includes('vimeo.com')) return 'vimeo';
    if (url.includes('tiktok.com')) return 'tiktok';
    if (url.includes('facebook.com') || url.includes('fb.com')) return 'facebook';
    return 'generic';
}

// YouTube Video Extractor - Using Background Script API
async function extractYouTubeVideos(pageUrl) {
    // Send message to background script to handle API call
    return new Promise((resolve, reject) => {
        chrome.runtime.sendMessage(
            { action: 'fetchYouTubeVideo', url: pageUrl },
            (response) => {
                if (response && response.success) {
                    resolve(response.data);
                } else {
                    console.error('YouTube API error:', response?.error);
                    resolve([]); // Return empty array on error
                }
            }
        );
    });
}

// Helper function to extract YouTube video ID
function extractYouTubeVideoId(url) {
    const patterns = [
        /(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
        /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
        /youtube\.com\/v\/([a-zA-Z0-9_-]{11})/
    ];

    for (const pattern of patterns) {
        const match = url.match(pattern);
        if (match && match[1]) {
            return match[1];
        }
    }

    return null;
}

// Twitter/X Video Extractor
function extractTwitterVideos() {
    const videos = [];

    try {
        // Find video elements
        const videoElements = document.querySelectorAll('video');

        videoElements.forEach((video, index) => {
            const src = video.src || (video.querySelector('source') && video.querySelector('source').src);

            if (src && src.startsWith('http')) {
                videos.push({
                    type: 'video',
                    url: src,
                    platform: 'twitter',
                    width: video.videoWidth || video.width,
                    height: video.videoHeight || video.height,
                    title: `Twitter Video ${index + 1}`,
                    quality: `${video.videoWidth}x${video.videoHeight}`
                });
            }
        });

        // Check for video containers with data attributes
        const videoContainers = document.querySelectorAll('[data-testid="videoPlayer"]');
        videoContainers.forEach(container => {
            const video = container.querySelector('video');
            if (video) {
                const src = video.src || (video.querySelector('source') && video.querySelector('source').src);
                if (src && !videos.find(v => v.url === src)) {
                    videos.push({
                        type: 'video',
                        url: src,
                        platform: 'twitter',
                        width: video.videoWidth,
                        height: video.videoHeight,
                        title: 'Twitter Video'
                    });
                }
            }
        });

    } catch (error) {
        console.error('Twitter extraction error:', error);
    }

    return videos;
}

// Instagram Video Extractor
function extractInstagramVideos() {
    const videos = [];

    try {
        // Find all video elements
        const videoElements = document.querySelectorAll('video');

        videoElements.forEach((video, index) => {
            const src = video.src || (video.querySelector('source') && video.querySelector('source').src);

            if (src && src.startsWith('http')) {
                videos.push({
                    type: 'video',
                    url: src,
                    platform: 'instagram',
                    width: video.videoWidth || video.width,
                    height: video.videoHeight || video.height,
                    title: `Instagram Video ${index + 1}`,
                    quality: `${video.videoWidth}x${video.videoHeight}`
                });
            }
        });

    } catch (error) {
        console.error('Instagram extraction error:', error);
    }

    return videos;
}

// Vimeo Video Extractor
function extractVimeoVideos() {
    const videos = [];

    try {
        // Vimeo uses standard video elements
        const videoElements = document.querySelectorAll('video');

        videoElements.forEach((video, index) => {
            const src = video.src || (video.querySelector('source') && video.querySelector('source').src);

            if (src && src.startsWith('http')) {
                videos.push({
                    type: 'video',
                    url: src,
                    platform: 'vimeo',
                    width: video.videoWidth || video.width,
                    height: video.videoHeight || video.height,
                    title: `Vimeo Video ${index + 1}`,
                    quality: `${video.videoWidth}x${video.videoHeight}`
                });
            }
        });

        // Check for Vimeo config
        const scripts = document.querySelectorAll('script');
        for (const script of scripts) {
            const content = script.textContent;
            if (content.includes('config = {')) {
                try {
                    const match = content.match(/config\s*=\s*({.+?});/s);
                    if (match) {
                        const config = JSON.parse(match[1]);
                        if (config.request && config.request.files) {
                            const progressive = config.request.files.progressive || [];
                            progressive.forEach(file => {
                                if (file.url) {
                                    videos.push({
                                        type: 'video',
                                        url: file.url,
                                        platform: 'vimeo',
                                        width: file.width,
                                        height: file.height,
                                        quality: file.quality,
                                        title: 'Vimeo Video'
                                    });
                                }
                            });
                        }
                    }
                } catch (e) {
                    console.error('Failed to parse Vimeo config:', e);
                }
            }
        }

    } catch (error) {
        console.error('Vimeo extraction error:', error);
    }

    return videos;
}

// TikTok Video Extractor
function extractTikTokVideos() {
    const videos = [];

    try {
        const videoElements = document.querySelectorAll('video');

        videoElements.forEach((video, index) => {
            const src = video.src || (video.querySelector('source') && video.querySelector('source').src);

            if (src && src.startsWith('http')) {
                videos.push({
                    type: 'video',
                    url: src,
                    platform: 'tiktok',
                    width: video.videoWidth || video.width,
                    height: video.videoHeight || video.height,
                    title: `TikTok Video ${index + 1}`,
                    quality: `${video.videoWidth}x${video.videoHeight}`
                });
            }
        });

    } catch (error) {
        console.error('TikTok extraction error:', error);
    }

    return videos;
}

// Generic Video Extractor (fallback for all other sites)
function extractGenericVideos() {
    const videos = [];

    try {
        // Find all video elements
        const videoElements = document.querySelectorAll('video');

        videoElements.forEach((video, index) => {
            const src = video.src || (video.querySelector('source') && video.querySelector('source').src);

            if (src && src.startsWith('http')) {
                videos.push({
                    type: 'video',
                    url: src,
                    platform: 'generic',
                    width: video.videoWidth || video.width,
                    height: video.videoHeight || video.height,
                    title: `Video ${index + 1}`,
                    quality: `${video.videoWidth}x${video.videoHeight}`
                });
            }
        });

        // Check for HLS streams (.m3u8)
        const allElements = document.querySelectorAll('*');
        allElements.forEach(element => {
            const dataAttrs = element.dataset;
            for (const key in dataAttrs) {
                const value = dataAttrs[key];
                if (typeof value === 'string' && value.includes('.m3u8')) {
                    if (!videos.find(v => v.url === value)) {
                        videos.push({
                            type: 'video',
                            url: value,
                            platform: 'generic',
                            title: 'HLS Stream',
                            quality: 'stream',
                            note: 'HLS stream - puede requerir herramientas especiales'
                        });
                    }
                }
            }
        });

    } catch (error) {
        console.error('Generic extraction error:', error);
    }

    return videos;
}

// Main extraction function
async function extractVideosFromPage(url) {
    const platform = detectPlatform(url);
    let videos = [];

    switch (platform) {
        case 'youtube':
            videos = await extractYouTubeVideos(url);
            break;
        case 'twitter':
            videos = extractTwitterVideos();
            break;
        case 'instagram':
            videos = extractInstagramVideos();
            break;
        case 'vimeo':
            videos = extractVimeoVideos();
            break;
        case 'tiktok':
            videos = extractTikTokVideos();
            break;
        default:
            videos = extractGenericVideos();
    }

    // Remove duplicates
    const uniqueVideos = Array.from(new Map(videos.map(v => [v.url, v])).values());

    return {
        platform: platform,
        videos: uniqueVideos
    };
}
