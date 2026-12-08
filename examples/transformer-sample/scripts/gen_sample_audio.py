"""Generate S1 MiniMax voiceover for the Transformer 20s sample (reads MINIMAX_API_KEY from env)."""
import json
import os
import urllib.request
from pathlib import Path

API_URL = "https://api.minimaxi.com/v1/t2a_v2"
API_KEY = os.environ.get("MINIMAX_API_KEY", "").strip()
if not API_KEY:
    raise SystemExit("Please set the MINIMAX_API_KEY environment variable first.")

SAMPLE_TEXT = (
    "同样是“苹果”两个字， <#0.25#> 凭什么大模型一眼就知道， <#0.2#> "
    "这句该接“脆”， <#0.25#> 那句却该接“卡”？ <#0.45#> "
    "其实，大模型写代码、做推理，底层全在做同一件事—— <#0.25#> 预测下一个字。 <#0.4#> "
    "今天两分钟，钻进它的心脏—— <#0.2#> Transformer。"
)

root = Path(__file__).resolve().parent.parent
audio_dir = root / "public" / "audio"
audio_dir.mkdir(parents=True, exist_ok=True)

payload = {
    "model": "speech-02-hd",
    "text": SAMPLE_TEXT,
    "stream": False,
    "voice_setting": {
        "voice_id": "male-qn-jingying-jingpin",
        "speed": 1.05,
        "vol": 1.0,
        "pitch": 0,
    },
    "audio_setting": {
        "sample_rate": 32000,
        "bitrate": 128000,
        "format": "mp3",
        "channel": 1,
    },
}

req = urllib.request.Request(
    API_URL,
    data=json.dumps(payload, ensure_ascii=False).encode("utf-8"),
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json",
    },
    method="POST",
)

with urllib.request.urlopen(req, timeout=30) as resp:
    res = json.loads(resp.read().decode("utf-8"))

if res.get("base_resp", {}).get("status_code") != 0:
    raise SystemExit(f"MiniMax API error: {res.get('base_resp')}")

mp3_path = audio_dir / "s1_vo.mp3"
mp3_path.write_bytes(bytes.fromhex(res["data"]["audio"]))
print("Saved voiceover:", mp3_path)
