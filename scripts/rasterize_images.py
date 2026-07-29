"""Rasterize suite SVGs to high-quality PNG + JPG (mcp-test-suite style)."""

from __future__ import annotations

from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

IMAGES = Path(__file__).resolve().parents[1] / "docs" / "images"
NAMES = [
    "hero-banner-suite",
    "architecture-suite",
    "multi-language-suite",
    "features-any-language",
    "feature-overview-suite",
]


def main() -> None:
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(device_scale_factor=2)
        for name in NAMES:
            svg = IMAGES / f"{name}.svg"
            uri = svg.resolve().as_uri()
            page.goto(uri, wait_until="networkidle")
            # Fit viewport to SVG intrinsic size
            box = page.evaluate(
                """() => {
                  const s = document.querySelector('svg');
                  const w = Number(s.getAttribute('width')) || s.viewBox.baseVal.width;
                  const h = Number(s.getAttribute('height')) || s.viewBox.baseVal.height;
                  return {w, h};
                }"""
            )
            page.set_viewport_size({"width": int(box["w"]), "height": int(box["h"])})
            page.goto(uri, wait_until="networkidle")
            png_path = IMAGES / f"{name}.png"
            page.screenshot(path=str(png_path), omit_background=False, type="png")
            img = Image.open(png_path).convert("RGB")
            jpg_path = IMAGES / f"{name}.jpg"
            img.save(jpg_path, "JPEG", quality=92, optimize=True)
            print(f"wrote {png_path.name} ({png_path.stat().st_size} bytes)")
            print(f"wrote {jpg_path.name} ({jpg_path.stat().st_size} bytes)")
        browser.close()


if __name__ == "__main__":
    main()
