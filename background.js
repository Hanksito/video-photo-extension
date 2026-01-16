// Background service worker for the extension
// This handles background tasks and communication

chrome.runtime.onInstalled.addListener(() => {
    console.log('Media Downloader extension installed');
});

// Listen for messages from content scripts or popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'download') {
        chrome.downloads.download({
            url: request.url,
            filename: request.filename,
            saveAs: false
        }, (downloadId) => {
            if (chrome.runtime.lastError) {
                sendResponse({ success: false, error: chrome.runtime.lastError });
            } else {
                sendResponse({ success: true, downloadId: downloadId });
            }
        });
        return true; // Keep the message channel open for async response
    }

    // Handle YouTube API requests
    if (request.action === 'fetchYouTubeVideo') {
        fetchYouTubeVideo(request.url)
            .then(result => sendResponse({ success: true, data: result }))
            .catch(error => sendResponse({ success: false, error: error.message }));
        return true; // Keep the message channel open for async response
    }
});

// YouTube API fetch function
async function fetchYouTubeVideo(pageUrl) {
    try {
        // Extract video ID
        const videoId = extractYouTubeVideoId(pageUrl);
        if (!videoId) {
            throw new Error('No se pudo extraer el ID del video');
        }

        // Try cobalt.tools API
        const apiUrl = 'https://api.cobalt.tools/api/json';

        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                url: pageUrl,
                vCodec: 'h264',
                vQuality: '1080',
                aFormat: 'mp3',
                isAudioOnly: false
            })
        });

        if (!response.ok) {
            throw new Error('Error en la API de cobalt.tools');
        }

        const data = await response.json();

        const videos = [];

        if (data.status === 'redirect' || data.status === 'stream') {
            videos.push({
                type: 'video',
                url: data.url,
                platform: 'youtube',
                quality: '1080p',
                title: `YouTube Video ${videoId}`,
                videoId: videoId,
                note: 'Extraído vía API'
            });
        } else if (data.status === 'picker' && data.picker) {
            data.picker.forEach((item, index) => {
                videos.push({
                    type: 'video',
                    url: item.url,
                    platform: 'youtube',
                    quality: `Opción ${index + 1}`,
                    title: `YouTube Video ${videoId}`,
                    videoId: videoId
                });
            });
        }

        return videos;
    } catch (error) {
        console.error('YouTube API error:', error);
        throw error;
    }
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
