"""Jutsu Lab clips from the app's own movement guides.

The app's guide loops (assets/demo/<id>.mp4, 480x600) show the hand sign first in a
dim room, then the real hold ring and the real effect. The site uses the same loops,
encoded from their 720x900 review masters (identical timing, made by the app's
tool_preview/guide/encode.py), so the hand sign is the first thing a visitor sees.

    python docs/jutsu-web2/encode_clips.py <masters dir> <guide report.json> [id ...]

masters dir : folder with <id>.mp4 at 720x900 (UX 1B review masters)
report.json : the guide build report (ogretici_sn = seconds of the sign-only intro)

Writes public/jutsu/w2/clip/<id>.mp4 (<= 1050 KiB, validator cap 1100 KiB) and
<id>.webp, the poster: the first bright frame with the sign held, so paused and
reduced-motion visitors still see the movement.
"""
import json
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "public/jutsu/w2/clip"
CAP = 1050 * 1024
masters, report_path, *only = sys.argv[1:]
report = json.loads(pathlib.Path(report_path).read_text("utf-8"))
lab = json.loads((ROOT / "src/content/jutsu-web2/lab.json").read_text("utf-8"))
ids = only or [j["id"] for j in lab["jutsus"]]


def encode(src: pathlib.Path, dst: pathlib.Path, crf: int, width: int) -> int:
    subprocess.run([
        "ffmpeg", "-v", "error", "-y", "-i", str(src),
        "-vf", f"scale={width}:-2:flags=lanczos", "-c:v", "libx264", "-preset", "veryslow",
        "-crf", str(crf), "-profile:v", "high", "-pix_fmt", "yuv420p", "-g", "30", "-an",
        "-movflags", "+faststart", str(dst),
    ], check=True)
    return dst.stat().st_size


for jid in ids:
    src = pathlib.Path(masters) / f"{jid}.mp4"
    dst = OUT / f"{jid}.mp4"
    crf, width = 27, 720
    while encode(src, dst, crf, width) > CAP:
        crf += 1
        if crf > 33:
            crf, width = 29, 600
    poster_t = report[jid]["ogretici_sn"] + 0.15
    subprocess.run([
        "ffmpeg", "-v", "error", "-y", "-ss", f"{poster_t:.2f}", "-i", str(src), "-frames:v", "1",
        "-vf", f"scale={width}:-2:flags=lanczos", "-c:v", "libwebp", "-quality", "80", str(OUT / f"{jid}.webp"),
    ], check=True)
    print(f"{jid}: crf {crf}, {width}px, {dst.stat().st_size / 1024:.0f} KiB, poster at {poster_t:.2f}s", flush=True)
