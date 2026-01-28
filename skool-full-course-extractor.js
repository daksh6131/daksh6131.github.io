// Skool Full Course Video Extractor
// This script extracts videos from ALL lessons in a Skool classroom
//
// Instructions:
// 1. Log into Skool and navigate to the classroom page
// 2. Open browser DevTools (F12 or Ctrl+Shift+I)
// 3. Go to the Console tab
// 4. Paste this entire script and press Enter
// 5. Wait for it to finish crawling all lessons
// 6. Copy the final output

(async function extractAllSkoolVideos() {
    console.log('🎬 Skool Full Course Extractor Started...');
    console.log('⏳ This may take a while depending on the number of lessons.\n');

    const allVideos = [];
    const processedUrls = new Set();

    // Helper function to wait
    const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    // Extract videos from current page
    function extractVideosFromPage() {
        const videos = [];
        const seen = new Set();

        function addVideo(url, title, type) {
            if (url && !seen.has(url)) {
                seen.add(url);
                videos.push({ url, title, type });
            }
        }

        // Vimeo
        document.querySelectorAll('iframe[src*="vimeo"]').forEach(iframe => {
            const src = iframe.src;
            const match = src.match(/player\.vimeo\.com\/video\/(\d+)/);
            if (match) {
                addVideo(`https://vimeo.com/${match[1]}`, document.title, 'vimeo');
            }
        });

        // YouTube
        document.querySelectorAll('iframe[src*="youtube"], iframe[src*="youtu.be"]').forEach(iframe => {
            addVideo(iframe.src, document.title, 'youtube');
        });

        // Wistia
        document.querySelectorAll('iframe[src*="wistia"]').forEach(iframe => {
            addVideo(iframe.src, document.title, 'wistia');
        });

        // Loom
        document.querySelectorAll('iframe[src*="loom"]').forEach(iframe => {
            addVideo(iframe.src, document.title, 'loom');
        });

        // Direct video
        document.querySelectorAll('video source, video[src]').forEach(v => {
            const src = v.src || v.getAttribute('src');
            if (src) addVideo(src, document.title, 'direct');
        });

        // Search in page source
        const html = document.documentElement.innerHTML;

        // Vimeo IDs in source
        const vimeoIds = html.matchAll(/player\.vimeo\.com\/video\/(\d+)/g);
        for (const m of vimeoIds) {
            addVideo(`https://vimeo.com/${m[1]}`, document.title, 'vimeo');
        }

        // Wistia in source
        const wistiaIds = html.matchAll(/fast\.wistia\.com\/embed\/medias\/([a-zA-Z0-9]+)/g);
        for (const m of wistiaIds) {
            addVideo(`https://fast.wistia.com/embed/medias/${m[1]}`, document.title, 'wistia');
        }

        return videos;
    }

    // Get all lesson links
    function getAllLessonLinks() {
        const links = new Set();

        // Look for lesson/module links
        document.querySelectorAll('a').forEach(a => {
            const href = a.href;
            if (href && href.includes('/classroom/') && href.includes('?md=')) {
                links.add(href);
            }
        });

        // Also look for clickable elements that might be lessons
        document.querySelectorAll('[data-href], [data-url]').forEach(el => {
            const href = el.getAttribute('data-href') || el.getAttribute('data-url');
            if (href && href.includes('classroom')) {
                links.add(href.startsWith('http') ? href : window.location.origin + href);
            }
        });

        return Array.from(links);
    }

    // First, get all lesson links from the main classroom page
    console.log('📚 Scanning for lesson links...');
    const lessonLinks = getAllLessonLinks();
    console.log(`Found ${lessonLinks.length} lesson links\n`);

    // Extract videos from current page first
    console.log(`📍 Extracting from current page: ${window.location.href}`);
    const currentPageVideos = extractVideosFromPage();
    currentPageVideos.forEach(v => {
        v.lessonUrl = window.location.href;
        v.lessonTitle = document.title;
        allVideos.push(v);
    });
    console.log(`   Found ${currentPageVideos.length} videos\n`);
    processedUrls.add(window.location.href);

    // Process each lesson link
    for (let i = 0; i < lessonLinks.length; i++) {
        const link = lessonLinks[i];

        if (processedUrls.has(link)) continue;
        processedUrls.add(link);

        console.log(`📍 [${i + 1}/${lessonLinks.length}] Processing: ${link.slice(0, 80)}...`);

        try {
            // Fetch the lesson page
            const response = await fetch(link, { credentials: 'include' });
            const html = await response.text();

            // Parse the HTML
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');
            const title = doc.title || `Lesson ${i + 1}`;

            // Extract videos from the fetched page
            const videos = [];

            // Vimeo
            const vimeoMatches = html.matchAll(/player\.vimeo\.com\/video\/(\d+)/g);
            for (const m of vimeoMatches) {
                const url = `https://vimeo.com/${m[1]}`;
                if (!videos.find(v => v.url === url)) {
                    videos.push({ url, title, type: 'vimeo', lessonUrl: link, lessonTitle: title });
                }
            }

            // Wistia
            const wistiaMatches = html.matchAll(/fast\.wistia\.com\/embed\/medias\/([a-zA-Z0-9]+)/g);
            for (const m of wistiaMatches) {
                const url = `https://fast.wistia.com/embed/medias/${m[1]}`;
                if (!videos.find(v => v.url === url)) {
                    videos.push({ url, title, type: 'wistia', lessonUrl: link, lessonTitle: title });
                }
            }

            // YouTube
            const ytMatches = html.matchAll(/(?:youtube\.com\/embed\/|youtu\.be\/)([a-zA-Z0-9_-]+)/g);
            for (const m of ytMatches) {
                const url = `https://www.youtube.com/watch?v=${m[1]}`;
                if (!videos.find(v => v.url === url)) {
                    videos.push({ url, title, type: 'youtube', lessonUrl: link, lessonTitle: title });
                }
            }

            // Loom
            const loomMatches = html.matchAll(/loom\.com\/(?:share|embed)\/([a-zA-Z0-9]+)/g);
            for (const m of loomMatches) {
                const url = `https://www.loom.com/share/${m[1]}`;
                if (!videos.find(v => v.url === url)) {
                    videos.push({ url, title, type: 'loom', lessonUrl: link, lessonTitle: title });
                }
            }

            videos.forEach(v => allVideos.push(v));
            console.log(`   ✓ Found ${videos.length} videos`);

            // Small delay to avoid rate limiting
            await wait(500);

        } catch (error) {
            console.log(`   ✗ Error: ${error.message}`);
        }
    }

    // Deduplicate videos
    const uniqueVideos = [];
    const seenUrls = new Set();
    allVideos.forEach(v => {
        if (!seenUrls.has(v.url)) {
            seenUrls.add(v.url);
            uniqueVideos.push(v);
        }
    });

    // Output results
    console.log('\n' + '='.repeat(60));
    console.log('🎉 EXTRACTION COMPLETE!');
    console.log('='.repeat(60));
    console.log(`Total unique videos found: ${uniqueVideos.length}\n`);

    // Group by type
    const byType = {};
    uniqueVideos.forEach(v => {
        byType[v.type] = byType[v.type] || [];
        byType[v.type].push(v);
    });

    Object.keys(byType).forEach(type => {
        console.log(`\n📹 ${type.toUpperCase()} (${byType[type].length} videos):`);
        console.log('-'.repeat(40));
        byType[type].forEach((v, i) => {
            console.log(`${i + 1}. ${v.lessonTitle || v.title}`);
            console.log(`   ${v.url}`);
        });
    });

    // Generate download script
    console.log('\n' + '='.repeat(60));
    console.log('📥 DOWNLOAD SCRIPT (save as download.sh):');
    console.log('='.repeat(60));
    console.log('#!/bin/bash\n');

    uniqueVideos.forEach((v, i) => {
        const sanitizedTitle = (v.lessonTitle || v.title || 'video')
            .replace(/[^a-zA-Z0-9\s]/g, '')
            .replace(/\s+/g, '_')
            .slice(0, 50);

        if (v.type === 'vimeo' || v.type === 'youtube') {
            console.log(`# ${v.lessonTitle || v.title}`);
            console.log(`yt-dlp "${v.url}" -o "${String(i + 1).padStart(2, '0')}-${sanitizedTitle}.%(ext)s"`);
            console.log('');
        }
    });

    // JSON output
    console.log('\n' + '='.repeat(60));
    console.log('📋 JSON DATA (for programmatic use):');
    console.log('='.repeat(60));

    const output = {
        totalVideos: uniqueVideos.length,
        extractedAt: new Date().toISOString(),
        sourceUrl: window.location.href,
        videos: uniqueVideos
    };

    console.log(JSON.stringify(output, null, 2));

    // Copy to clipboard
    try {
        await navigator.clipboard.writeText(JSON.stringify(output, null, 2));
        console.log('\n✅ JSON data copied to clipboard!');
    } catch (e) {
        console.log('\n⚠️ Could not copy to clipboard. Please copy manually from above.');
    }

    return output;
})();
