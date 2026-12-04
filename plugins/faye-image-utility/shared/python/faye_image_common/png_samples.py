"""Normalize PNG samples and transparency keys before color conversion."""

import io

from PIL import Image, ImageChops


def normalize_png_samples(image: Image.Image, raw: bytes) -> Image.Image:
    """Preserve grayscale tones and compare transparency keys at source precision."""

    # IHDR follows the PNG signature. Its bit depth and color type are at offsets 24–25.
    depth, color_type = raw[24:26]
    key = image.info.get("transparency")
    if color_type == 0 and depth == 16:
        # Keep the high byte before converting to L, which otherwise clips samples at 255.
        gray = image.point(lambda sample: sample * (1 / 256)).convert("L")
        if key is not None:
            alpha_lut = bytearray([255]) * 65536
            alpha_lut[key] = 0
            gray.putalpha(image.convert("I").point(alpha_lut, "L"))
        return gray

    if key is None or depth == 8:
        return image
    if color_type == 0 and depth < 8:
        gray = image.convert("L")
        # Pillow already expands the 1-bit key. For 2/4-bit images only the pixels were scaled.
        gray.info["transparency"] = key if depth == 1 else key * 255 // ((1 << depth) - 1)
        return gray

    if color_type == 2 and depth == 16:
        # Pillow normally keeps each sample's high byte. Decode the low bytes with the
        # same PNG filters/interlacing so equal high bytes cannot erase a distinct color.
        with Image.open(io.BytesIO(raw), formats=("PNG",)) as low:
            low.tile = [tile._replace(args="RGB;16L") for tile in low.tile]
            low.load()
            low.info["transparency"] = tuple(sample & 255 for sample in key)
            low_alpha = low.convert("RGBA").getchannel("A")
        image.info["transparency"] = tuple(sample >> 8 for sample in key)
        rgba = image.convert("RGBA")
        rgba.putalpha(ImageChops.lighter(rgba.getchannel("A"), low_alpha))
        return rgba

    return image
