// Skool Video URL Extractor
// Instructions:
// 1. Log into Skool and navigate to the classroom page
// 2. Open browser DevTools (F12 or Ctrl+Shift+I)
// 3. Go to the Console tab
// 4. Paste this entire script and press Enter
// 5. Copy the output - it will contain all video URLs found

(async function extractSkoolVideos() {
    console.log('🎬 Skool Video Extractor Started...\n');

    const videos = [];
    const seen = new Set();

    // Helper to add unique videos
    function addVideo(url, title = 'Unknown', type = 'unknown') {
        if (url && !seen.has(url)) {
            seen.add(url);
            videos.push({ url, title, type });
        }
    }

    // 1. Check for Vimeo embeds (common on Skool)
    document.querySelectorAll('iframe[src*="vimeo"]').forEach(iframe => {
        const src = iframe.src;
        const title = iframe.title || iframe.closest('[class*="title"]')?.textContent?.trim() || 'Vimeo Video';
        addVideo(src, title, 'vimeo-iframe');

        // Extract Vimeo ID
        const match = src.match(/player\.vimeo\.com\/video\/(\d+)/);
        if (match) {
            addVideo(`https://vimeo.com/${match[1]}`, title, 'vimeo');
        }
    });

    // 2. Check for Wistia embeds
    document.querySelectorAll('iframe[src*="wistia"], [class*="wistia"]').forEach(el => {
        const src = el.src || el.getAttribute('data-src');
        if (src) addVideo(src, 'Wistia Video', 'wistia');
    });

    // 3. Check for YouTube embeds
    document.querySelectorAll('iframe[src*="youtube"], iframe[src*="youtu.be"]').forEach(iframe => {
        const src = iframe.src;
        addVideo(src, 'YouTube Video', 'youtube');
    });

    // 4. Check for direct video elements
    document.querySelectorAll('video').forEach(video => {
        const src = video.src || video.querySelector('source')?.src;
        if (src) addVideo(src, 'Direct Video', 'mp4');
    });

    // 5. Check for Loom embeds
    document.querySelectorAll('iframe[src*="loom"]').forEach(iframe => {
        addVideo(iframe.src, 'Loom Video', 'loom');
    });

    // 6. Search all iframes
    document.querySelectorAll('iframe').forEach(iframe => {
        const src = iframe.src;
        if (src && (src.includes('video') || src.includes('player') || src.includes('embed'))) {
            addVideo(src, 'Embedded Video', 'iframe');
        }
    });

    // 7. Check for video URLs in data attributes
    document.querySelectorAll('[data-video-url], [data-src], [data-video]').forEach(el => {
        const url = el.getAttribute('data-video-url') || el.getAttribute('data-src') || el.getAttribute('data-video');
        if (url) addVideo(url, 'Data Attribute Video', 'data-attr');
    });

    // 8. Search page source for video patterns
    const pageHTML = document.documentElement.innerHTML;

    // Vimeo patterns
    const vimeoMatches = pageHTML.matchAll(/player\.vimeo\.com\/video\/(\d+)/g);
    for (const match of vimeoMatches) {
        addVideo(`https://vimeo.com/${match[1]}`, 'Vimeo (from source)', 'vimeo');
    }

    // Wistia patterns
    const wistiaMatches = pageHTML.matchAll(/wistia\.com\/(?:embed|medias)\/([a-zA-Z0-9]+)/g);
    for (const match of wistiaMatches) {
        addVideo(`https://fast.wistia.com/embed/medias/${match[1]}`, 'Wistia (from source)', 'wistia');
    }

    // 9. Look for Skool-specific video containers
    document.querySelectorAll('[class*="video"], [class*="player"], [class*="media"]').forEach(el => {
        const iframe = el.querySelector('iframe');
        if (iframe?.src) {
            addVideo(iframe.src, el.textContent?.slice(0, 50)?.trim() || 'Skool Video', 'skool-container');
        }
    });

    // 10. Check for module/lesson links that might contain videos
    const lessonLinks = [];
    document.querySelectorAll('a[href*="classroom"], a[href*="module"], a[href*="lesson"]').forEach(link => {
        const href = link.href;
        const title = link.textContent?.trim() || 'Lesson';
        if (href && !seen.has(href)) {
            lessonLinks.push({ url: href, title });
        }
    });

    // Output results
    console.log('=' .repeat(60));
    console.log('📹 VIDEOS FOUND ON CURRENT PAGE:');
    console.log('=' .repeat(60));

    if (videos.length === 0) {
        console.log('No videos found on this page.');
        console.log('\nTry scrolling down to load more content, or navigate to a specific lesson.');
    } else {
        videos.forEach((v, i) => {
            console.log(`\n${i + 1}. [${v.type.toUpperCase()}] ${v.title}`);
            console.log(`   URL: ${v.url}`);
        });
    }

    if (lessonLinks.length > 0) {
        console.log('\n' + '=' .repeat(60));
        console.log('📚 LESSON LINKS FOUND (may contain more videos):');
        console.log('=' .repeat(60));
        lessonLinks.slice(0, 20).forEach((l, i) => {
            console.log(`${i + 1}. ${l.title}`);
            console.log(`   ${l.url}`);
        });
        if (lessonLinks.length > 20) {
            console.log(`\n... and ${lessonLinks.length - 20} more lessons`);
        }
    }

    // Create downloadable output
    const output = {
        videos,
        lessonLinks,
        extractedAt: new Date().toISOString(),
        pageUrl: window.location.href
    };

    console.log('\n' + '=' .repeat(60));
    console.log('📋 COPY-PASTE DATA (JSON):');
    console.log('=' .repeat(60));
    console.log(JSON.stringify(output, null, 2));

    // Create download commands for yt-dlp
    if (videos.length > 0) {
        console.log('\n' + '=' .repeat(60));
        console.log('🔽 YT-DLP DOWNLOAD COMMANDS:');
        console.log('=' .repeat(60));
        videos.forEach((v, i) => {
            if (v.type === 'vimeo' || v.type === 'youtube') {
                console.log(`yt-dlp "${v.url}" -o "${i + 1}-%(title)s.%(ext)s"`);
            }
        });
    }

    // Return for programmatic access
    return output;
})();
