"""Re-pixelate BG.png: snap the blurred upscale back to its native pixel grid.

The source art is pixel art that was upscaled ~2.79x with bilinear filtering,
which smeared every pixel boundary. We fit the grid (scale + offset), average
each fractional block back to a single native pixel (exact area sampling),
then upscale with NEAREST at an integer factor for perfectly uniform pixels.
"""

from PIL import Image, ImageFilter
import numpy as np

SRC = "assets/BG-original.png"
OUT = "public/BG.png"

# Fitted grid (see FFT/phase fit): pixel boundaries at offset + k * scale
SX, OX = 2.786, 0.86
SY, OY = 2.789, 0.91
NW, NH = 735, 412  # native resolution (2048/SX, 1150/SY)

OUT_SCALE = 3  # integer nearest-neighbor upscale for the final image

MEDIAN_FILTER = False  # 3x3 median at native res, kills 1px speckle
QUANTIZE = 96  # >0: median-cut to N colors, no dithering


def axis_weights(n_out: int, n_in: int, scale: float, offset: float) -> np.ndarray:
    """Area-overlap weights mapping input pixels to output (native) pixels."""
    idx = np.arange(n_in)
    lo = offset + np.arange(n_out) * scale
    hi = lo + scale
    L = np.maximum(lo[:, None], idx[None, :])
    H = np.minimum(hi[:, None], idx[None, :] + 1.0)
    w = np.clip(H - L, 0.0, None)
    return w / w.sum(axis=1, keepdims=True)


def main() -> None:
    im = Image.open(SRC).convert("RGB")
    a = np.asarray(im).astype(np.float64)

    wx = axis_weights(NW, a.shape[1], SX, OX)
    wy = axis_weights(NH, a.shape[0], SY, OY)
    rows = wy @ a.reshape(a.shape[0], -1)  # (NH, W*C)
    rows = rows.reshape(NH, a.shape[1], 3)
    native = np.stack([rows[:, :, c] @ wx.T for c in range(3)], axis=2)
    native = np.clip(np.rint(native), 0, 255).astype(np.uint8)

    out = Image.fromarray(native)
    print("native unique colors:", len(np.unique(native.reshape(-1, 3), axis=0)))

    if MEDIAN_FILTER:
        out = out.filter(ImageFilter.MedianFilter(3))
    if QUANTIZE:
        out = out.quantize(colors=QUANTIZE, dither=Image.Dither.NONE)

    final = out.resize((NW * OUT_SCALE, NH * OUT_SCALE), Image.NEAREST)
    final.save(OUT, optimize=True)
    print("saved", OUT, final.size)


if __name__ == "__main__":
    main()
