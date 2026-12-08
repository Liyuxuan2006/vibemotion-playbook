"""Analyze voiceover silence cues, SFX exact transient peaks, or BGM energy curves.

Usage:
  python analyze_audio_cues.py vo <voiceover.mp3>
  python analyze_audio_cues.py sfx <file_or_dir>
  python analyze_audio_cues.py bgm <track.mp3> [max_sec=45] [step_sec=0.5]
"""
import math
import struct
import subprocess
import sys
from pathlib import Path


def analyze_vo(path: Path):
    dur = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "default=noprint_wrappers=1:nokey=1", str(path)]
    ).decode().strip()
    print(f"Duration: {float(dur):.3f}s")
    proc = subprocess.run(
        ["ffmpeg", "-i", str(path), "-af", "silencedetect=noise=-35dB:d=0.14", "-f", "null", "-"],
        capture_output=True, text=True
    )
    for line in proc.stderr.splitlines():
        if "silence_" in line:
            print(line.split("] ", 1)[-1])


def analyze_sfx(target: Path):
    files = sorted(target.glob("*.mp3")) + sorted(target.glob("*.wav")) if target.is_dir() else [target]
    for p in files:
        pcm = subprocess.check_output(
            ["ffmpeg", "-v", "error", "-i", str(p), "-ac", "1", "-ar", "16000", "-f", "s16le", "-"]
        )
        samples = struct.unpack(f"<{len(pcm)//2}h", pcm)
        if not samples:
            continue
        max_val = max(abs(s) for s in samples) or 1
        peak_idx = max(range(len(samples)), key=lambda i: abs(samples[i]))
        onset_idx = next((i for i, s in enumerate(samples) if abs(s) >= max_val * 0.08), 0)
        peak_s = peak_idx / 16000
        print(
            f"{p.name:20s} | dur={len(samples)/16000:.2f}s | onset={onset_idx/16000:.3f}s "
            f"| peak={peak_s:.3f}s (-{round(peak_s*60)}f @60fps) | amp={max_val/32767:.2f}"
        )


def analyze_bgm(path: Path, max_sec: float = 45.0, step_sec: float = 0.5):
    pcm = subprocess.check_output(
        ["ffmpeg", "-v", "error", "-i", str(path), "-t", str(max_sec),
         "-ac", "1", "-ar", "8000", "-f", "s16le", "-"]
    )
    samples = struct.unpack(f"<{len(pcm)//2}h", pcm)
    win = int(8000 * step_sec)
    for i in range(0, len(samples), win):
        chunk = samples[i:i + win]
        if not chunk:
            break
        rms = math.sqrt(sum(x * x for x in chunk) / len(chunk)) / 32767
        print(f"{i/8000:5.1f}s: {rms:.3f} {'#' * int(rms * 80)}")


if __name__ == "__main__":
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(1)
    mode = sys.argv[1].lower()
    target = Path(sys.argv[2])
    if mode == "vo":
        analyze_vo(target)
    elif mode == "sfx":
        analyze_sfx(target)
    elif mode == "bgm":
        max_s = float(sys.argv[3]) if len(sys.argv) > 3 else 45.0
        step_s = float(sys.argv[4]) if len(sys.argv) > 4 else 0.5
        analyze_bgm(target, max_s, step_s)
    else:
        print("Unknown mode:", mode)
        sys.exit(1)
