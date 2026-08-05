"""Render 1:1 wordmark logo from PP Mondwest (navbar wordmark)."""

from pathlib import Path

from fontTools.misc.transform import Transform
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
WOFF2 = ROOT / "src" / "app" / "fonts" / "PPMondwest-Regular.woff2"
TTF = ROOT / "scripts" / "_mondwest-temp.ttf"
PUBLIC = ROOT / "public"

BG = (4, 4, 241)
FG = (255, 255, 255)
SIZE = 1024
TEXT = "VELA"
FILL_RATIO = 0.72


def write_favicon(logo: Image.Image) -> None:
    """Multi-size PNG ICO for browser tabs."""
    import io
    import struct

    def png_bytes(im: Image.Image) -> bytes:
        buf = io.BytesIO()
        im.convert("RGBA").save(buf, format="PNG")
        return buf.getvalue()

    frames = [
        logo.convert("RGBA").resize((s, s), Image.Resampling.LANCZOS)
        for s in (16, 32, 48)
    ]
    num = len(frames)
    header = struct.pack("<HHH", 0, 1, num)
    entries = b""
    images = b""
    offset = 6 + 16 * num
    for im in frames:
        data = png_bytes(im)
        w, h = im.size
        entries += struct.pack(
            "<BBBBHHII", w % 256, h % 256, 0, 0, 1, 32, len(data), offset
        )
        images += data
        offset += len(data)

    out = ROOT / "src" / "app" / "favicon.ico"
    out.write_bytes(header + entries + images)
    print(f"favicon -> {out}")


def ensure_ttf() -> Path:
    font = TTFont(str(WOFF2))
    font.save(str(TTF))
    return TTF


def render_png(ttf: Path) -> None:
    lo, hi = 40, 900
    best = lo
    target_w = SIZE * FILL_RATIO
    img = Image.new("RGB", (SIZE, SIZE), BG)
    draw = ImageDraw.Draw(img)
    while lo <= hi:
        mid = (lo + hi) // 2
        font = ImageFont.truetype(str(ttf), mid)
        bbox = draw.textbbox((0, 0), TEXT, font=font)
        w = bbox[2] - bbox[0]
        h = bbox[3] - bbox[1]
        if w <= target_w and h <= SIZE * 0.55:
            best = mid
            lo = mid + 1
        else:
            hi = mid - 1

    font = ImageFont.truetype(str(ttf), best)
    bbox = draw.textbbox((0, 0), TEXT, font=font)
    w, h = bbox[2] - bbox[0], bbox[3] - bbox[1]
    x = (SIZE - w) / 2 - bbox[0]
    y = (SIZE - h) / 2 - bbox[1]
    draw.text((x, y), TEXT, font=font, fill=FG)

    png = PUBLIC / "logo.png"
    img.save(png, "PNG")
    img.resize((512, 512), Image.Resampling.LANCZOS).save(
        PUBLIC / "apple-touch-icon.png", "PNG"
    )
    img.resize((180, 180), Image.Resampling.LANCZOS).save(
        ROOT / "src" / "app" / "apple-icon.png", "PNG"
    )
    write_favicon(img)
    print(f"png font={best} text={w}x{h} -> {png}")


def render_svg(ttf: Path) -> None:
    font = TTFont(str(ttf))
    glyph_set = font.getGlyphSet()
    cmap = font.getBestCmap()

    glyphs = []
    x = 0
    for ch in TEXT:
        gname = cmap[ord(ch)]
        g = glyph_set[gname]
        glyphs.append((g, x))
        x += g.width
    total_w = x

    bp = BoundsPen(glyph_set)
    for g, _ in glyphs:
        g.draw(bp)
    xmin, ymin, xmax, ymax = bp.bounds

    scale = (SIZE * FILL_RATIO) / total_w
    tx = (SIZE - total_w * scale) / 2
    ty = (SIZE + (ymax + ymin) * scale) / 2

    paths = []
    for g, ox in glyphs:
        pen = SVGPathPen(glyph_set)
        t = Transform(scale, 0, 0, -scale, tx + ox * scale, ty)
        g.draw(TransformPen(pen, t))
        d = pen.getCommands()
        if d:
            paths.append(d)

    body = "\n".join(f'    <path d="{d}"/>' for d in paths)
    svg = f"""<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {SIZE} {SIZE}" width="{SIZE}" height="{SIZE}" role="img" aria-label="{TEXT}">
  <rect width="{SIZE}" height="{SIZE}" fill="#0404F1"/>
  <g fill="#FFFFFF">
{body}
  </g>
</svg>
"""
    out = PUBLIC / "logo.svg"
    out.write_text(svg, encoding="utf-8")
    (ROOT / "src" / "app" / "icon.svg").write_text(svg, encoding="utf-8")
    print(f"svg paths={len(paths)} -> {out} + app/icon.svg")


def main() -> None:
    ttf = ensure_ttf()
    render_png(ttf)
    render_svg(ttf)
    ttf.unlink(missing_ok=True)


if __name__ == "__main__":
    main()
