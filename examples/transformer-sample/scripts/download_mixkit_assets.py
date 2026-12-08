"""Download curated royalty-free Mixkit BGM and studio SFX for the Transformer sample."""
import concurrent.futures
import subprocess
from pathlib import Path

root = Path(__file__).resolve().parent.parent
bgm_dir = root / "public" / "audio" / "bgm_library"
sfx_dir = root / "public" / "sfx" / "studio"
bgm_dir.mkdir(parents=True, exist_ok=True)
sfx_dir.mkdir(parents=True, exist_ok=True)

ASSETS = [
    (bgm_dir / "04_deep_urban.mp3", "https://assets.mixkit.co/music/623/623.mp3"),
    (sfx_dir / "ui_pop.mp3", "https://assets.mixkit.co/active_storage/sfx/3005/3005-preview.mp3"),
    (sfx_dir / "ui_select.mp3", "https://assets.mixkit.co/active_storage/sfx/3124/3124-preview.mp3"),
    (sfx_dir / "ui_click.mp3", "https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3"),
    (sfx_dir / "whoosh_fast.mp3", "https://assets.mixkit.co/active_storage/sfx/1492/1492-preview.mp3"),
    (sfx_dir / "impact_boom.mp3", "https://assets.mixkit.co/active_storage/sfx/1143/1143-preview.mp3"),
    (sfx_dir / "riser.mp3", "https://assets.mixkit.co/active_storage/sfx/790/790-preview.mp3"),
]


def download_one(item):
    dest, url = item
    subprocess.check_call(
        ["curl", "-sSL", "-A", "Mozilla/5.0", "--max-time", "30", "-o", str(dest), url]
    )
    return f"[OK] {dest.relative_to(root)}"


with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:
    for line in ex.map(download_one, ASSETS):
        print(line)
