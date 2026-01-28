#!/usr/bin/env python3
"""
Skool Video Downloader
Downloads videos extracted from Skool classroom pages.

Usage:
    1. Run the browser console script to extract video URLs
    2. Save the JSON output to 'videos.json'
    3. Run: python download_videos.py

Requirements:
    pip install yt-dlp
"""

import json
import subprocess
import os
import sys
from pathlib import Path


def sanitize_filename(name: str) -> str:
    """Remove invalid characters from filename."""
    invalid_chars = '<>:"/\\|?*'
    for char in invalid_chars:
        name = name.replace(char, '')
    return name.strip()[:100]


def download_video(url: str, output_name: str, output_dir: str = "downloads") -> bool:
    """Download a video using yt-dlp."""
    os.makedirs(output_dir, exist_ok=True)

    output_template = os.path.join(output_dir, f"{output_name}.%(ext)s")

    cmd = [
        "yt-dlp",
        url,
        "-o", output_template,
        "--no-playlist",
        "--restrict-filenames",
        "--merge-output-format", "mp4",
    ]

    print(f"\n{'='*60}")
    print(f"Downloading: {output_name}")
    print(f"URL: {url}")
    print(f"{'='*60}")

    try:
        result = subprocess.run(cmd, capture_output=False)
        return result.returncode == 0
    except FileNotFoundError:
        print("ERROR: yt-dlp not found. Install it with: pip install yt-dlp")
        return False
    except Exception as e:
        print(f"ERROR: {e}")
        return False


def download_from_json(json_file: str):
    """Download all videos from a JSON file."""
    with open(json_file, 'r') as f:
        data = json.load(f)

    videos = data.get('videos', [])
    if not videos:
        print("No videos found in JSON file.")
        return

    print(f"Found {len(videos)} videos to download.\n")

    success_count = 0
    fail_count = 0

    for i, video in enumerate(videos, 1):
        url = video.get('url', '')
        title = video.get('lessonTitle') or video.get('title') or f'video_{i}'
        video_type = video.get('type', 'unknown')

        # Skip non-downloadable types
        if video_type not in ['vimeo', 'youtube', 'loom', 'direct']:
            print(f"Skipping {title} (type: {video_type} - may not be downloadable)")
            continue

        output_name = f"{str(i).zfill(2)}-{sanitize_filename(title)}"

        if download_video(url, output_name):
            success_count += 1
            print(f"✓ Downloaded successfully")
        else:
            fail_count += 1
            print(f"✗ Failed to download")

    print(f"\n{'='*60}")
    print(f"DOWNLOAD COMPLETE")
    print(f"{'='*60}")
    print(f"Successful: {success_count}")
    print(f"Failed: {fail_count}")


def download_from_urls(urls: list):
    """Download videos from a list of URLs."""
    for i, url in enumerate(urls, 1):
        output_name = f"video_{str(i).zfill(2)}"
        download_video(url, output_name)


def main():
    if len(sys.argv) > 1:
        # If argument provided, treat it as JSON file or URL
        arg = sys.argv[1]

        if arg.endswith('.json'):
            download_from_json(arg)
        elif arg.startswith('http'):
            download_video(arg, "video_01")
        else:
            print(f"Unknown argument: {arg}")
            print("Usage: python download_videos.py [videos.json or URL]")
    else:
        # Look for videos.json in current directory
        if os.path.exists('videos.json'):
            download_from_json('videos.json')
        else:
            print("Skool Video Downloader")
            print("=" * 40)
            print("\nUsage:")
            print("  python download_videos.py videos.json  - Download from JSON file")
            print("  python download_videos.py <URL>        - Download single video")
            print("\nTo get videos.json:")
            print("  1. Open Skool classroom in browser while logged in")
            print("  2. Open DevTools (F12) -> Console")
            print("  3. Paste the extractor script")
            print("  4. Save the JSON output to videos.json")


if __name__ == "__main__":
    main()
