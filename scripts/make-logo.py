"""Lager transparente logovarianter fra design/logo-kilde/original.jpeg.

Beholder: «Bygg Team», mesterikonet, «VEST AS» (og www.byggteamvest.no i «med-url»-variantene).
Fjerner: «Forhandler av Hedalm Anebyhus», bakgrunn og svart felt.
Lager hver farge i to utgaver: «-med-url» og «-uten-url».
Kjør: python scripts/make-logo.py
"""
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "design/logo-kilde/original.jpeg"
OUT = ROOT / "public/logo"
SCALE = 4
BG_GREY = (0x22, 0x22, 0x24)  # bakgrunnsgrå i originalen

VARIANTS = {
    "sort": (0, 0, 0),
    "gra": BG_GREY,
    "hvit": (255, 255, 255),  # for mørke flater
}


def build(with_url: bool) -> Image.Image:
    im = Image.open(SRC).convert("L")
    mask = ImageDraw.Draw(im)
    # Fjern Hedalm-delen: alt over rad 135, og svak kantstøy fra «ANEBYHUS» til høyre ned til rad 185
    mask.rectangle([0, 0, im.width, 135], fill=0)
    mask.rectangle([300, 0, im.width, 185], fill=0)
    # Fjern svart felt under logoen
    mask.rectangle([0, 329, im.width, im.height], fill=0)
    if not with_url:
        # www.byggteamvest.no ligger i rad 302–328, x ≥ 286 («VEST AS» slutter på rad 297, mesterikonet er x < 150)
        mask.rectangle([270, 300, im.width, 332], fill=0)

    im = im.crop((0, 130, im.width, 332))
    im = im.resize((im.width * SCALE, im.height * SCALE), Image.LANCZOS)

    # Lysstyrke → alfa. Bakgrunn (~34) og JPEG-støy blir 0, hvit tekst blir 255.
    LO, HI = 70, 225
    alpha = im.point(lambda v: 0 if v <= LO else 255 if v >= HI else round((v - LO) * 255 / (HI - LO)))

    bbox = alpha.getbbox()
    pad = round((bbox[3] - bbox[1]) * 0.06)
    box = (max(bbox[0] - pad, 0), max(bbox[1] - pad, 0), min(bbox[2] + pad, alpha.width), min(bbox[3] + pad, alpha.height))
    return alpha.crop(box)


OUT.mkdir(parents=True, exist_ok=True)
for old in OUT.glob("byggteam-vest-*"):
    old.unlink()

for suffix, with_url in (("med-url", True), ("uten-url", False)):
    alpha = build(with_url)
    for color, rgb in VARIANTS.items():
        name = f"byggteam-vest-{color}-{suffix}"
        logo = Image.new("RGBA", alpha.size, rgb + (0,))
        logo.putalpha(alpha)
        logo.save(OUT / f"{name}.png", optimize=True)
        # mindre versjon for nettsiden (2x retina for ~80 px høyde)
        small = logo.resize((round(logo.width * 160 / logo.height), 160), Image.LANCZOS)
        small.save(OUT / f"{name}-160.png", optimize=True)
        small.save(OUT / f"{name}-160.webp", quality=90, method=6)
        print(name, logo.size, small.size)
