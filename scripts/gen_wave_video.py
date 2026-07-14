#!/usr/bin/env python3
"""Generate a short cinematic dark wave-loop MP4 for the hero background."""

from __future__ import annotations

import math
import os
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / ".pydeps"))

import imageio_ffmpeg  # noqa: E402
import numpy as np  # noqa: E402
from PIL import Image  # noqa: E402

FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
OUT = ROOT / "public" / "videos" / "hero-bg.mp4"
FALLBACK = ROOT / "public" / "hero-bg.png"
WAVE_STILL = Path(
    "/Users/mauryans/.cursor/projects/Users-mauryans-College-Docs-Website/assets/wave-fallback.png"
)

W, H = 1280, 720
FPS = 24
DURATION = 4.0  # seamless loop
FRAMES = int(FPS * DURATION)


def frame_at(t: float) -> np.ndarray:
    """Procedural dark liquid-wave field. t in [0, 1) for seamless loop."""
    yy = np.linspace(0, 1, H, dtype=np.float32)[:, None]
    xx = np.linspace(0, 1, W, dtype=np.float32)[None, :]

    phase = t * 2.0 * math.pi

    # Layered traveling waves
    w1 = np.sin(xx * 7.5 + phase) * np.cos(yy * 3.2 - phase * 0.7)
    w2 = np.sin((xx * 1.4 + yy * 0.9) * 9.0 - phase * 1.3)
    w3 = np.sin(xx * 18.0 + yy * 4.0 + phase * 0.5) * 0.35
    field = (w1 * 0.55 + w2 * 0.35 + w3 * 0.25)

    # Soft vertical falloff (horizon glow)
    glow = np.exp(-((yy - 0.32) ** 2) / 0.08)
    rim = np.clip(field * 0.5 + 0.5, 0, 1)
    highlight = np.clip(rim * glow * 1.35, 0, 1)

    # Color: near-black base + warm gold highlights + cool blue undertone
    r = 8 + highlight * 210 + rim * 18
    g = 8 + highlight * 130 + rim * 12
    b = 12 + highlight * 70 + (1 - rim) * 28 + glow * 20

    # Extra specular ridges
    ridges = np.clip(np.sin(field * 6.0 + phase) * 0.5 + 0.5, 0, 1) ** 4
    r = np.clip(r + ridges * 55, 0, 255)
    g = np.clip(g + ridges * 40, 0, 255)
    b = np.clip(b + ridges * 25, 0, 255)

    # Vignette
    cx = (xx - 0.55) ** 2 + (yy - 0.45) ** 2
    vig = np.clip(1.0 - cx * 1.4, 0.25, 1.0)
    r *= vig
    g *= vig
    b *= vig

    rgb = np.dstack([r, g, b]).astype(np.uint8)
    return rgb


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)

    # Also refresh static fallback from generated wave still if present
    if WAVE_STILL.exists():
        img = Image.open(WAVE_STILL).convert("RGB").resize((W, H), Image.Resampling.LANCZOS)
        img.save(FALLBACK, optimize=True)
        print(f"Wrote fallback still → {FALLBACK}")

    cmd = [
        FFMPEG,
        "-y",
        "-f",
        "rawvideo",
        "-vcodec",
        "rawvideo",
        "-pix_fmt",
        "rgb24",
        "-s",
        f"{W}x{H}",
        "-r",
        str(FPS),
        "-i",
        "-",
        "-an",
        "-c:v",
        "libx264",
        "-pix_fmt",
        "yuv420p",
        "-preset",
        "fast",
        "-crf",
        "23",
        "-movflags",
        "+faststart",
        str(OUT),
    ]

    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)
    assert proc.stdin is not None

    try:
        for i in range(FRAMES):
            t = i / FRAMES  # [0, 1) seamless
            frame = frame_at(t)
            proc.stdin.write(frame.tobytes())
            if i % 12 == 0:
                print(f"frame {i + 1}/{FRAMES}")
        proc.stdin.close()
        err = proc.stderr.read().decode("utf-8", errors="ignore") if proc.stderr else ""
        code = proc.wait()
        if code != 0:
            print(err[-2000:])
            raise SystemExit(f"ffmpeg failed with code {code}")
    finally:
        if proc.poll() is None:
            proc.kill()

    size = OUT.stat().st_size
    print(f"Wrote {OUT} ({size / 1024:.0f} KB, {DURATION}s @ {FPS}fps, muted)")


if __name__ == "__main__":
    main()
