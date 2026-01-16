// Elements - Quick Scan Tab
const scanBtn = document.getElementById('scanBtn');
const downloadAllBtn = document.getElementById('downloadAllBtn');
const filterImages = document.getElementById('filterImages');
const filterVideos = document.getElementById('filterVideos');
const loading = document.getElementById('loading');
const results = document.getElementById('results');
const empty = document.getElementById('empty');
const stats = document.getElementById('stats');
const mediaList = document.getElementById('mediaList');
const imageCount = document.getElementById('imageCount');
const videoCount = document.getElementById('videoCount');

// Elements - Advanced Videos Tab
const detectVideosBtn = document.getElementById('detectVideosBtn');
const downloadAllVideosBtn = document.getElementById('downloadAllVideosBtn');
const advancedLoading = document.getElementById('advancedLoading');
const advancedResults = document.getElementById('advancedResults');
const advancedEmpty = document.getElementById('advancedEmpty');
const advancedVideoList = document.getElementById('advancedVideoList');
const platformInfo = document.getElementById('platformInfo');
const platformBadge = document.getElementById('platformBadge');
const platformText = document.getElementById('platformText');
const platformWarning = document.getElementById('platformWarning');
const warningText = document.getElementById('warningText');

// Tab elements
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

let currentMedia = [];
let currentAdvancedVideos = [];

// Scan button click
scanBtn.addEventListener('click', async () => {
    showLoading();

    try {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

        // Inject content script and get media
        const results = await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            function: scanPageForMedia
        });

        if (results && results[0] && results[0].result) {
            currentMedia = results[0].result;
            displayMedia(currentMedia);
        } else {
            showEmpty();
        }
    } catch (error) {
        console.error('Error scanning page:', error);
        showEmpty();
    }
});

// Download all button
downloadAllBtn.addEventListener('click', () => {
    const filtered = getFilteredMedia();
    filtered.forEach((media, index) => {
        setTimeout(() => downloadMedia(media), index * 100);
    });
});

// Filter checkboxes
filterImages.addEventListener('change', () => {
    displayMedia(currentMedia);
});

filterVideos.addEventListener('change', () => {
    displayMedia(currentMedia);
});

// Tab switching
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.dataset.tab;

        // Update active tab button
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Update active tab content
        tabContents.forEach(content => content.classList.remove('active'));
        if (tabName === 'quick') {
            document.getElementById('quickTab').classList.add('active');
        } else if (tabName === 'advanced') {
            document.getElementById('advancedTab').classList.add('active');
        }
    });
});

// Advanced video detection
detectVideosBtn.addEventListener('click', async () => {
    showAdvancedLoading();

    try {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

        // First, inject the video-extractors.js file
        await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            files: ['video-extractors.js']
        });

        // Then execute the extraction function
        const results = await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            function: async function (url) {
                // This function runs in the page context
                if (typeof extractVideosFromPage === 'function') {
                    return await extractVideosFromPage(url);
                } else {
                    console.error('extractVideosFromPage not found');
                    return { platform: 'generic', videos: [] };
                }
            },
            args: [tab.url]
        });

        if (results && results[0] && results[0].result) {
            const data = results[0].result;
            currentAdvancedVideos = data.videos;

            // Update platform info
            updatePlatformInfo(data.platform, tab.url);

            // Display videos
            if (currentAdvancedVideos.length > 0) {
                displayAdvancedVideos(currentAdvancedVideos);
            } else {
                showAdvancedEmpty();
            }
        } else {
            showAdvancedEmpty();
        }
    } catch (error) {
        console.error('Error detecting videos:', error);
        showAdvancedEmpty();
    }
});

// Download all advanced videos
downloadAllVideosBtn.addEventListener('click', () => {
    currentAdvancedVideos.forEach((video, index) => {
        setTimeout(() => downloadMedia(video), index * 100);
    });
});

// Function that runs in the page context to find media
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

    // Find background images in CSS
    const allElements = document.querySelectorAll('*');
    allElements.forEach((element, index) => {
        const style = window.getComputedStyle(element);
        const bgImage = style.backgroundImage;
        if (bgImage && bgImage !== 'none') {
            const urlMatch = bgImage.match(/url\(['"]?(.*?)['"]?\)/);
            if (urlMatch && urlMatch[1] && urlMatch[1].startsWith('http')) {
                media.push({
                    type: 'image',
                    url: urlMatch[1],
                    width: element.offsetWidth,
                    height: element.offsetHeight,
                    alt: `bg-image-${index + 1}`
                });
            }
        }
    });

    // Remove duplicates
    const uniqueMedia = Array.from(new Map(media.map(item => [item.url, item])).values());

    return uniqueMedia;
}

// Display media in the popup
function displayMedia(media) {
    const filtered = getFilteredMedia(media);

    if (filtered.length === 0) {
        showEmpty();
        return;
    }

    // Update stats
    const images = filtered.filter(m => m.type === 'image');
    const videos = filtered.filter(m => m.type === 'video');

    imageCount.textContent = `📷 ${images.length} imágenes`;
    videoCount.textContent = `🎬 ${videos.length} videos`;

    // Clear and populate media list
    mediaList.innerHTML = '';

    filtered.forEach(media => {
        const item = createMediaItem(media);
        mediaList.appendChild(item);
    });

    showResults();
}

// Create media item element
function createMediaItem(media) {
    const div = document.createElement('div');
    div.className = 'media-item';

    const preview = document.createElement(media.type === 'video' ? 'video' : 'img');
    preview.className = 'media-preview';
    preview.src = media.url;
    if (media.type === 'video') {
        preview.muted = true;
    }

    const info = document.createElement('div');
    info.className = 'media-info';

    const type = document.createElement('span');
    type.className = `media-type ${media.type}`;
    type.textContent = media.type === 'image' ? 'IMAGEN' : 'VIDEO';

    const url = document.createElement('div');
    url.className = 'media-url';
    url.textContent = media.url;
    url.title = media.url;

    const size = document.createElement('div');
    size.className = 'media-size';
    size.textContent = `${media.width || '?'} × ${media.height || '?'}`;

    info.appendChild(type);
    info.appendChild(url);
    info.appendChild(size);

    const downloadBtn = document.createElement('button');
    downloadBtn.className = 'download-btn';
    downloadBtn.textContent = '⬇️ Descargar';
    downloadBtn.addEventListener('click', () => downloadMedia(media));

    div.appendChild(preview);
    div.appendChild(info);
    div.appendChild(downloadBtn);

    return div;
}

// Download media
function downloadMedia(media) {
    const filename = getFilenameFromUrl(media.url) || media.alt;

    chrome.downloads.download({
        url: media.url,
        filename: filename,
        saveAs: false
    }, (downloadId) => {
        if (chrome.runtime.lastError) {
            console.error('Download error:', chrome.runtime.lastError);
        }
    });
}

// Get filename from URL
function getFilenameFromUrl(url) {
    try {
        const urlObj = new URL(url);
        const pathname = urlObj.pathname;
        const filename = pathname.substring(pathname.lastIndexOf('/') + 1);
        return filename || 'download';
    } catch (e) {
        return 'download';
    }
}

// Get filtered media based on checkboxes
function getFilteredMedia(media = currentMedia) {
    return media.filter(m => {
        if (m.type === 'image' && !filterImages.checked) return false;
        if (m.type === 'video' && !filterVideos.checked) return false;
        return true;
    });
}

// UI state functions
function showLoading() {
    loading.classList.remove('hidden');
    results.classList.add('hidden');
    empty.classList.add('hidden');
    stats.classList.add('hidden');
}

function showResults() {
    loading.classList.add('hidden');
    results.classList.remove('hidden');
    empty.classList.add('hidden');
    stats.classList.remove('hidden');
}

function showEmpty() {
    loading.classList.add('hidden');
    results.classList.add('hidden');
    empty.classList.remove('hidden');
    stats.classList.add('hidden');
}

// Advanced video functions
function updatePlatformInfo(platform, url) {
    platformBadge.textContent = platform.toUpperCase();
    platformBadge.className = `platform-badge ${platform}`;

    const platformNames = {
        youtube: 'YouTube',
        twitter: 'Twitter/X',
        instagram: 'Instagram',
        vimeo: 'Vimeo',
        tiktok: 'TikTok',
        facebook: 'Facebook',
        generic: 'Sitio Web'
    };

    platformText.textContent = `Detectado: ${platformNames[platform] || platform}`;
    platformInfo.classList.remove('hidden');

    // Show platform-specific warnings
    const warnings = {
        youtube: 'YouTube usa una API externa para extraer videos. Puede tardar unos segundos.',
        twitter: 'Algunos videos pueden estar en formato blob y no descargarse correctamente.',
        instagram: 'Requiere estar logueado. Algunos videos pueden no estar disponibles.',
        tiktok: 'Algunos videos pueden tener protección contra descarga.'
    };

    if (warnings[platform]) {
        warningText.textContent = warnings[platform];
        platformWarning.classList.remove('hidden');
    } else {
        platformWarning.classList.add('hidden');
    }
}

function displayAdvancedVideos(videos) {
    advancedVideoList.innerHTML = '';

    videos.forEach(video => {
        const item = createAdvancedVideoItem(video);
        advancedVideoList.appendChild(item);
    });

    showAdvancedResults();
}

function createAdvancedVideoItem(video) {
    const div = document.createElement('div');
    div.className = 'media-item';

    // Create preview
    const preview = document.createElement('video');
    preview.className = 'media-preview';
    preview.src = video.url;
    preview.muted = true;
    preview.preload = 'metadata';

    // Create info section
    const info = document.createElement('div');
    info.className = 'media-info';

    // Platform badge
    const platformBadge = document.createElement('span');
    platformBadge.className = `media-type video`;
    platformBadge.textContent = (video.platform || 'VIDEO').toUpperCase();

    // Quality badge if available
    if (video.quality) {
        const qualityBadge = document.createElement('span');
        qualityBadge.className = 'quality-badge';
        if (video.quality.includes('1080') || video.quality.includes('FHD')) {
            qualityBadge.classList.add('fhd');
        } else if (video.quality.includes('720') || video.quality.includes('HD')) {
            qualityBadge.classList.add('hd');
        }
        qualityBadge.textContent = video.quality;
        platformBadge.appendChild(qualityBadge);
    }

    // Title
    const title = document.createElement('div');
    title.className = 'media-url';
    title.textContent = video.title || 'Video';
    title.title = video.title || video.url;

    // Size/quality info
    const sizeInfo = document.createElement('div');
    sizeInfo.className = 'media-size';
    const parts = [];
    if (video.width && video.height) {
        parts.push(`${video.width} × ${video.height}`);
    }
    if (video.fps) {
        parts.push(`${video.fps}fps`);
    }
    if (video.note) {
        parts.push(video.note);
    }
    sizeInfo.textContent = parts.join(' • ');

    info.appendChild(platformBadge);
    info.appendChild(title);
    if (parts.length > 0) {
        info.appendChild(sizeInfo);
    }

    // Download button
    const downloadBtn = document.createElement('button');
    downloadBtn.className = 'download-btn';
    downloadBtn.textContent = '⬇️ Descargar';
    downloadBtn.addEventListener('click', () => downloadMedia(video));

    div.appendChild(preview);
    div.appendChild(info);
    div.appendChild(downloadBtn);

    return div;
}

function showAdvancedLoading() {
    advancedLoading.classList.remove('hidden');
    advancedResults.classList.add('hidden');
    advancedEmpty.classList.add('hidden');
    platformInfo.classList.add('hidden');
    platformWarning.classList.add('hidden');
}

function showAdvancedResults() {
    advancedLoading.classList.add('hidden');
    advancedResults.classList.remove('hidden');
    advancedEmpty.classList.add('hidden');
}

function showAdvancedEmpty() {
    advancedLoading.classList.add('hidden');
    advancedResults.classList.add('hidden');
    advancedEmpty.classList.remove('hidden');
}

