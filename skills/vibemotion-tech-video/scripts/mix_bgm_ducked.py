"""Master a studio BGM track with vocal-band EQ carving & FFmpeg sidechain ducking.

Usage:
  python mix_bgm_ducked.py <bgm_in> <vo_in> <bgm_out> [duration_sec=20.2] [bgm_start_sec=0.0] [vo_delay_ms=150] [bgm_vol=0.38]
"""
import subprocess
import sys


def main():
    if len(sys.argv) < 4:
        print(__doc__)
        sys.exit(1)

    bgm_in, vo_in, bgm_out = sys.argv[1], sys.argv[2], sys.argv[3]
    duration = float(sys.argv[4]) if len(sys.argv) > 4 else 20.2
    start_sec = float(sys.argv[5]) if len(sys.argv) > 5 else 0.0
    vo_delay_ms = int(sys.argv[6]) if len(sys.argv) > 6 else 150
    bgm_vol = float(sys.argv[7]) if len(sys.argv) > 7 else 0.38
    fade_out_st = max(0.0, duration - 1.8)

    filter_complex = (
        f"[0:a]atrim=start={start_sec}:duration={duration},asetpts=PTS-STARTPTS,"
        f"loudnorm=I=-16:TP=-1.5:LRA=11,"
        f"highpass=f=35,equalizer=f=1800:t=q:w=1.1:g=-4.5,equalizer=f=3200:t=q:w=1.4:g=-3.0,"
        f"volume={bgm_vol},afade=t=in:st=0:d=0.5,afade=t=out:st={fade_out_st:.2f}:d=1.8[bgm_eq];"
        f"[1:a]adelay={vo_delay_ms}|{vo_delay_ms},apad=whole_dur={duration},"
        f"aformat=sample_rates=48000:channel_layouts=stereo[vo_sc];"
        f"[bgm_eq]aformat=sample_rates=48000:channel_layouts=stereo[bgm_fmt];"
        f"[bgm_fmt][vo_sc]sidechaincompress=threshold=0.025:ratio=4.5:attack=25:release=320:makeup=1.0[bgm_ducked]"
    )

    cmd = [
        "ffmpeg", "-y",
        "-i", bgm_in,
        "-i", vo_in,
        "-filter_complex", filter_complex,
        "-map", "[bgm_ducked]",
        "-c:a", "libmp3lame", "-b:a", "192k",
        bgm_out,
    ]
    subprocess.check_call(cmd)
    print(f"[OK] Mastered sidechain-ducked BGM -> {bgm_out}")


if __name__ == "__main__":
    main()
