"""
Floyd–Steinberg dither pipeline for section figures.

Typical usage (figure cutout on brand blue):

  python scripts/dither.py assets/sources/contact.png public/contact-dither-fine.png

Full-scene hero (no rembg), e.g. Caesar field:

  python scripts/dither.py assets/sources/caesar.png public/BG-nous.png --full-scene

Requires: pillow, numpy, and optionally rembg for cutouts.
"""

from __future__ import annotations

import argparse
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parents[1]
BRAND_BLUE = (4, 4, 241)
WHITE = (255, 255, 255)


def hard_alpha(im: Image.Image, threshold: int = 128) -> Image.Image:
    rgba = im.convert("RGBA")
    r, g, b, a = rgba.split()
    a = a.point(lambda p: 255 if p >= threshold else 0)
    return Image.merge("RGBA", (r, g, b, a))


def keep_largest_blobs(im: Image.Image, min_area: int = 80) -> Image.Image:
    """Drop tiny alpha speckles; keep connected components above min_area."""
    rgba = im.convert("RGBA")
    alpha = np.array(rgba.split()[3])
    mask = alpha > 0
    # Simple flood-fill component filter
    h, w = mask.shape
    visited = np.zeros_like(mask, dtype=bool)
    keep = np.zeros_like(mask, dtype=bool)
    for y in range(h):
        for x in range(w):
            if not mask[y, x] or visited[y, x]:
                continue
            stack = [(y, x)]
            cells: list[tuple[int, int]] = []
            visited[y, x] = True
            while stack:
                cy, cx = stack.pop()
                cells.append((cy, cx))
                for ny, nx in (
                    (cy - 1, cx),
                    (cy + 1, cx),
                    (cy, cx - 1),
                    (cy, cx + 1),
                ):
                    if 0 <= ny < h and 0 <= nx < w and mask[ny, nx] and not visited[ny, nx]:
                        visited[ny, nx] = True
                        stack.append((ny, nx))
            if len(cells) >= min_area:
                for cy, cx in cells:
                    keep[cy, cx] = True
    out = rgba.copy()
    arr = np.array(out)
    arr[..., 3] = np.where(keep, 255, 0)
    return Image.fromarray(arr, "RGBA")


def erode_alpha(im: Image.Image, pixels: int = 1) -> Image.Image:
    if pixels <= 0:
        return im
    rgba = im.convert("RGBA")
    a = rgba.split()[3].filter(ImageFilter.MinFilter(pixels * 2 + 1))
    r, g, b, _ = rgba.split()
    return Image.merge("RGBA", (r, g, b, a))


def composite_on_blue(im: Image.Image) -> Image.Image:
    bg = Image.new("RGBA", im.size, (*BRAND_BLUE, 255))
    return Image.alpha_composite(bg, im.convert("RGBA")).convert("RGB")


def floyd_steinberg_bw(gray: Image.Image) -> Image.Image:
    """Error-diffusion dither to pure black/white."""
    arr = np.array(gray.convert("L"), dtype=np.float32)
    h, w = arr.shape
    for y in range(h):
        for x in range(w):
            old = arr[y, x]
            new = 255.0 if old >= 128 else 0.0
            arr[y, x] = new
            err = old - new
            if x + 1 < w:
                arr[y, x + 1] += err * 7 / 16
            if y + 1 < h and x > 0:
                arr[y + 1, x - 1] += err * 3 / 16
            if y + 1 < h:
                arr[y + 1, x] += err * 5 / 16
            if y + 1 < h and x + 1 < w:
                arr[y + 1, x + 1] += err * 1 / 16
    return Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "L")


def map_to_brand(bw: Image.Image) -> Image.Image:
    """Black → brand blue, white → white."""
    arr = np.array(bw.convert("L"))
    out = np.zeros((*arr.shape, 3), dtype=np.uint8)
    out[arr < 128] = BRAND_BLUE
    out[arr >= 128] = WHITE
    return Image.fromarray(out, "RGB")


def strip_white_edge(im: Image.Image, blue: tuple[int, int, int] = BRAND_BLUE) -> Image.Image:
    """Kill 1px white fringe against brand blue (common after dither)."""
    arr = np.array(im.convert("RGB"))
    h, w, _ = arr.shape
    white = (arr == 255).all(axis=2)
    is_blue = (arr[..., 0] == blue[0]) & (arr[..., 1] == blue[1]) & (arr[..., 2] == blue[2])
    # white pixel that touches blue becomes blue
    for dy, dx in ((-1, 0), (1, 0), (0, -1), (0, 1)):
        shifted = np.roll(np.roll(is_blue, dy, axis=0), dx, axis=1)
        fringe = white & shifted
        arr[fringe] = blue
    return Image.fromarray(arr, "RGB")


def try_rembg(im: Image.Image) -> Image.Image:
    try:
        from rembg import remove
    except ImportError as e:
        raise SystemExit(
            "rembg is required for cutouts. pip install rembg  (or pass --full-scene)"
        ) from e
    return remove(im)


def process(
    src: Path,
    dst: Path,
    *,
    full_scene: bool,
    erode: int,
    scale_up: int,
    nearest_up: int,
) -> None:
    im = Image.open(src).convert("RGBA")

    if not full_scene:
        im = try_rembg(im)
        im = hard_alpha(im)
        im = keep_largest_blobs(im)
        if erode:
            im = erode_alpha(im, erode)
        rgb = composite_on_blue(im)
    else:
        rgb = im.convert("RGB")

    # Prep tone before dither
    rgb = ImageOps.autocontrast(rgb)
    rgb = rgb.filter(ImageFilter.UnsharpMask(radius=1.2, percent=120, threshold=2))
    if scale_up > 1:
        rgb = rgb.resize(
            (rgb.width * scale_up, rgb.height * scale_up),
            Image.Resampling.LANCZOS,
        )

    gray = rgb.convert("L")
    bw = floyd_steinberg_bw(gray)
    brand = map_to_brand(bw)
    brand = strip_white_edge(brand)

    if nearest_up > 1:
        brand = brand.resize(
            (brand.width * nearest_up, brand.height * nearest_up),
            Image.Resampling.NEAREST,
        )

    dst.parent.mkdir(parents=True, exist_ok=True)
    brand.save(dst, "PNG")
    print(f"wrote {dst} ({brand.size[0]}x{brand.size[1]})")


def main() -> None:
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("src", type=Path, help="Source image under assets/sources/")
    p.add_argument("dst", type=Path, help="Output PNG under public/")
    p.add_argument(
        "--full-scene",
        action="store_true",
        help="Skip rembg / cutout (for full hero fields)",
    )
    p.add_argument("--erode", type=int, default=1, help="Alpha erode radius (cutouts)")
    p.add_argument("--scale-up", type=int, default=2, help="Lanczos upscale before dither")
    p.add_argument("--nearest-up", type=int, default=2, help="Nearest upscale after dither")
    args = p.parse_args()
    process(
        args.src,
        args.dst,
        full_scene=args.full_scene,
        erode=args.erode,
        scale_up=args.scale_up,
        nearest_up=args.nearest_up,
    )


if __name__ == "__main__":
    main()
