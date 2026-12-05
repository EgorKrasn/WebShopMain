import os
from PIL import Image, ImageDraw, ImageFont

WATERMARK_TEXT = "САНДРИН ТАЙМ"
WATERMARK_SUBTEXT = "сандрин тайм"


def _load_font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidate_paths = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
        "C:/Windows/Fonts/arialbd.ttf",
        "C:/Windows/Fonts/segoeui.ttf",
        "C:/Windows/Fonts/calibrib.ttf",
    ]
    for path in candidate_paths:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size=size)
            except OSError:
                continue
    return ImageFont.load_default()


def _draw_center_watermark(rgba: Image.Image) -> Image.Image:
    """
    Один аккуратный полупрозрачный водяной знак по центру (для витрины сайта).
    Single subtle centered watermark for on-site catalog & modal viewing.
    """
    width, height = rgba.size
    overlay = Image.new("RGBA", (width, height), (255, 255, 255, 0))
    draw = ImageDraw.Draw(overlay)

    font_size = max(22, int(min(width, height) * 0.068))
    font = _load_font(font_size)

    bbox = draw.textbbox((0, 0), WATERMARK_TEXT, font=font)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    cx = (width - tw) // 2
    cy = (height - th) // 2

    # Тёмно-синяя обводка/тень + полупрозрачный белый текст (читается и на белом, и на чёрном фоне)
    draw.text((cx + 1, cy + 1), WATERMARK_TEXT, font=font, fill=(15, 23, 42, 75))
    draw.text((cx, cy), WATERMARK_TEXT, font=font, fill=(255, 255, 255, 110))

    return Image.alpha_composite(rgba, overlay)



def _draw_grid_watermark(rgba: Image.Image) -> Image.Image:
    """
    Плотная диагональная сетка из множества маленьких водяных знаков (при скачивании).
    Dense diagonal grid of small watermarks when image is downloaded or opened directly.
    """
    width, height = rgba.size
    overlay = Image.new("RGBA", (width, height), (255, 255, 255, 0))

    diag = int((width**2 + height**2) ** 0.5) + 100
    pattern_layer = Image.new("RGBA", (diag, diag), (255, 255, 255, 0))
    p_draw = ImageDraw.Draw(pattern_layer)

    # Мелкий шрифт и частый шаг сетки / Small font & tight grid spacing
    font_size = max(11, int(min(width, height) * 0.024))
    font = _load_font(font_size)
    label = f"{WATERMARK_TEXT} • {WATERMARK_SUBTEXT}"

    bbox = p_draw.textbbox((0, 0), label, font=font)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]

    step_x = max(tw + 38, int(width * 0.24))
    step_y = max(th + 34, int(height * 0.12))

    for row_idx, y in enumerate(range(0, diag, step_y)):
        offset_x = (step_x // 2) if (row_idx % 2 == 1) else 0
        for x in range(offset_x, diag, step_x):
            p_draw.text((x + 1, y + 1), label, font=font, fill=(15, 23, 42, 65))
            p_draw.text((x, y), label, font=font, fill=(255, 255, 255, 85))

    rotated = pattern_layer.rotate(26, resample=Image.Resampling.BICUBIC, expand=False)
    crop_x = (diag - width) // 2
    crop_y = (diag - height) // 2
    overlay.alpha_composite(rotated.crop((crop_x, crop_y, crop_x + width, crop_y + height)))

    return Image.alpha_composite(rgba, overlay)


def get_watermarked_image_path(original_path: str, cache_dir: str, mode: str = "grid") -> str:
    """
    Возвращает путь к кэшированной копии фото с выбранным типом водяного знака:
    - mode="center": аккуратный знак по центру (для отображения в <img> на сайте)
    - mode="grid": множество мелких знаков по всей площади (при скачивании/прямом открытии)
    """
    safe_mode = "center" if mode == "center" else "grid"
    mode_dir = os.path.join(cache_dir, safe_mode)
    os.makedirs(mode_dir, exist_ok=True)

    filename = os.path.basename(original_path)
    cached_path = os.path.join(mode_dir, filename)

    orig_mtime = os.path.getmtime(original_path)
    if os.path.exists(cached_path) and os.path.getmtime(cached_path) >= orig_mtime:
        return cached_path

    with Image.open(original_path) as base_img:
        rgba = base_img.convert("RGBA")
        combined = _draw_center_watermark(rgba) if safe_mode == "center" else _draw_grid_watermark(rgba)

        ext = os.path.splitext(filename)[1].lower()
        if ext in (".jpg", ".jpeg"):
            combined.convert("RGB").save(cached_path, format="JPEG", quality=88, optimize=True)
        elif ext == ".webp":
            combined.save(cached_path, format="WEBP", quality=88)
        else:
            combined.save(cached_path, format="PNG", optimize=True)

    return cached_path
