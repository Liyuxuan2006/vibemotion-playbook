"""Fetch a public Douyin reference video MP4 via the public web player detail endpoint
and verify stream integrity with ffprobe + ffmpeg.

Usage:
  python fetch_douyin_ref.py <share_url_or_video_id> <output.mp4> [--prefer 1080|720] [--max-sec N]

Notes:
  - Only queries public, unauthenticated metadata. If the endpoint returns empty JSON
    or blocks access, exits cleanly with an error so the user can supply a local MP4.
"""
import json
import re
import subprocess
import sys
from pathlib import Path

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/143.0.0.0 Safari/537.36"


def extract_video_id(src: str) -> str:
    if re.fullmatch(r"\d{15,22}", src.strip()):
        return src.strip()
    m = re.search(r"(?:/video/|modal_id=)(\d{15,22})", src)
    if m:
        return m.group(1)
    # Follow redirect on short share URL
    effective = subprocess.check_output(
        ["curl.exe", "--fail", "-sSL", "--max-time", "15", "-o", "NUL", "-w", "%{url_effective}", src],
        text=True,
    ).strip()
    m = re.search(r"(?:/video/|modal_id=)(\d{15,22})", effective)
    if not m:
        raise RuntimeError(f"Could not resolve Douyin video ID from: {effective}")
    return m.group(1)


def pick_stream(bit_rates: list, prefer: str = "1080"):
    mp4_h264 = [
        b for b in bit_rates
        if b.get("format") == "mp4" and b.get("is_h265") == 0 and b.get("play_addr", {}).get("url_list")
    ]
    if not mp4_h264:
        return None
    target_order = ["normal_1080_0", "normal_720_0", "normal_540_0"] if prefer == "1080" else ["normal_720_0", "normal_1080_0", "normal_540_0"]
    for gear in target_order:
        for b in mp4_h264:
            if b.get("gear_name") == gear:
                return b
    return mp4_h264[0]


def main():
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(1)

    src = sys.argv[1]
    out_path = Path(sys.argv[2])
    prefer = "1080"
    if "--prefer" in sys.argv:
        prefer = sys.argv[sys.argv.index("--prefer") + 1]

    video_id = extract_video_id(src)
    detail_url = f"https://www.douyin.com/aweme/v1/web/aweme/detail/?aweme_id={video_id}&aid=6383"
    raw = subprocess.check_output(
        [
            "curl.exe", "--fail", "-sSL", "--max-time", "15",
            "-A", UA,
            "-H", "Accept: application/json, text/plain, */*",
            "-H", "Origin: https://open.douyin.com",
            "-e", "https://open.douyin.com/",
            detail_url,
        ],
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    if not raw.strip():
        raise RuntimeError("Empty response from Douyin detail endpoint.")

    detail = json.loads(raw).get("aweme_detail")
    if not detail or str(detail.get("aweme_id")) != video_id:
        raise RuntimeError(f"aweme_detail missing or ID mismatch for {video_id}")

    stream = pick_stream(detail.get("video", {}).get("bit_rate", []), prefer=prefer)
    if not stream:
        raise RuntimeError("No H.264 MP4 rendition found in bit_rate list.")

    out_path.parent.mkdir(parents=True, exist_ok=True)
    downloaded = False
    for media_url in stream["play_addr"]["url_list"]:
        proc = subprocess.run(
            ["curl.exe", "--fail", "-sSL", "--max-time", "120", "-A", UA, "-e", "https://www.douyin.com/", "-o", str(out_path), media_url]
        )
        if proc.returncode == 0 and out_path.exists() and out_path.stat().st_size > 10000:
            downloaded = True
            break
    if not downloaded:
        raise RuntimeError("Failed to download from all media URLs.")

    # Verify video + audio streams via ffprobe and full decode via ffmpeg
    probe = subprocess.check_output(
        [
            "ffprobe", "-v", "error",
            "-show_entries", "format=duration:stream=codec_name,codec_type,width,height",
            "-of", "json", str(out_path),
        ],
        text=True,
    )
    subprocess.check_call(
        ["ffmpeg", "-v", "error", "-xerror", "-i", str(out_path), "-map", "0:v:0", "-map", "0:a:0", "-f", "null", "-"]
    )
    author = detail.get("author", {}).get("nickname", "")
    desc = (detail.get("desc", "") or "").replace("\n", " ")[:60]
    print(f"[OK] {video_id} | {author} | {desc}")
    print(f"     Saved: {out_path} ({out_path.stat().st_size / (1024*1024):.2f} MB, gear={stream.get('gear_name')})")
    print(probe.strip())


if __name__ == "__main__":
    main()
