"""Lager favicon av B-en fra «Bygg» og T-en fra «Team» i logoen.

T-en står litt lavere enn B-en, slik som i logoen. Resultat i public/:

- favicon.svg            hvit på koks (synlig både i lyse og mørke fanelinjer)
- favicon.ico            16/32/48 px, hvit på koks – for nettlesere uten SVG-favicon
- apple-touch-icon.png   180 px, hvit på koks – for hjemskjerm på iPhone/iPad

Kjør fra prosjektroten (etter scripts/make-logo.py):

    python scripts/make-favicon.py
"""

import base64
import io
from collections import deque
from pathlib import Path

from PIL import Image, ImageFilter

ROT = Path(__file__).resolve().parent.parent
LOGO = ROT / "public" / "logo" / "byggteam-vest-sort-uten-url.png"
UT = ROT / "public"

B_FRO = (80, 200)  # et punkt inne i B-en
T_FRO = (1030, 420)  # et punkt inne i stammen på T-en
SENK = 0.30  # hvor mye lavere T-en står, som andel av B-ens høyde
LUFT = 0.05  # avstand mellom bokstavene, som andel av B-ens høyde
KANT = 0.04  # luft rundt monogrammet i ikonet
KOKS = (34, 34, 36)


def bokstav(alfa: Image.Image, fro: tuple[int, int]) -> Image.Image:
    """Klipper ut én sammenhengende bokstav (med kantutjevningen rundt) fra alfakanalen."""
    w, h = alfa.size
    px = alfa.load()
    sett = {fro}
    ko = deque([fro])
    while ko:
        x, y = ko.popleft()
        for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= nx < w and 0 <= ny < h and (nx, ny) not in sett and px[nx, ny] > 100:
                sett.add((nx, ny))
                ko.append((nx, ny))
    maske = Image.new("L", alfa.size, 0)
    mp = maske.load()
    for p in sett:
        mp[p] = 255
    maske = maske.filter(ImageFilter.MaxFilter(5))  # ta med de myke kantpikslene
    ren = Image.composite(alfa, Image.new("L", alfa.size, 0), maske)
    return ren.crop(ren.getbbox())


def monogram() -> Image.Image:
    alfa = Image.open(LOGO).getchannel("A")
    b = bokstav(alfa, B_FRO)
    t = bokstav(alfa, T_FRO)
    dy = round(b.height * SENK)
    luft = round(b.height * LUFT)

    # Skyv T-en så nær B-en som mulig uten at de rører hverandre
    bf = b.point(lambda v: 255 if v > 60 else 0).filter(ImageFilter.MaxFilter(2 * (luft // 2) + 1))
    tf = t.point(lambda v: 255 if v > 60 else 0)
    hoyde = max(b.height, dy + t.height)
    dx = b.width
    while dx > 0:
        lerret = Image.new("L", (b.width + t.width, hoyde), 0)
        lerret.paste(bf, (0, 0))
        prove = Image.new("L", lerret.size, 0)
        prove.paste(tf, (dx - 1, dy))
        if Image.composite(lerret, Image.new("L", lerret.size, 0), prove).getbbox():
            break
        dx -= 1

    bilde = Image.new("L", (dx + t.width, hoyde), 0)
    bilde.paste(b, (0, 0))
    bilde.paste(Image.new("L", t.size, 255), (dx, dy), t)
    side = round(max(bilde.size) * (1 + 2 * KANT))
    kvadrat = Image.new("L", (side, side), 0)
    kvadrat.paste(bilde, ((side - bilde.width) // 2, (side - bilde.height) // 2))
    return kvadrat


def farget(alfa: Image.Image, farge: tuple[int, int, int], storrelse: int) -> Image.Image:
    a = alfa.resize((storrelse, storrelse), Image.LANCZOS)
    bilde = Image.new("RGBA", a.size, farge + (0,))
    bilde.putalpha(a)
    return bilde


def main() -> None:
    m = monogram()

    # SVG: koks rute med hvitt monogram
    maske = farget(m, (255, 255, 255), 112)
    buf = io.BytesIO()
    maske.save(buf, "PNG", optimize=True)
    data = base64.b64encode(buf.getvalue()).decode()
    koks = "#{:02x}{:02x}{:02x}".format(*KOKS)
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 128 128">
  <rect width="128" height="128" rx="20" fill="{koks}"/>
  <image x="8" y="8" width="112" height="112" href="data:image/png;base64,{data}" xlink:href="data:image/png;base64,{data}"/>
</svg>
"""
    (UT / "favicon.svg").write_text(svg, encoding="utf-8")

    def rute(storrelse: int, innrykk: float) -> Image.Image:
        bilde = Image.new("RGBA", (storrelse, storrelse), KOKS + (255,))
        inn = round(storrelse * innrykk)
        bilde.alpha_composite(farget(m, (255, 255, 255), storrelse - 2 * inn), (inn, inn))
        return bilde

    ico = [rute(n, 0.04) for n in (48, 32, 16)]
    ico[0].save(UT / "favicon.ico", sizes=[(48, 48), (32, 32), (16, 16)], append_images=ico[1:])

    touch = Image.new("RGBA", (180, 180), KOKS + (255,))
    innhold = farget(m, (255, 255, 255), 132)
    touch.alpha_composite(innhold, (24, 24))
    touch.convert("RGB").save(UT / "apple-touch-icon.png", optimize=True)

    rute(512, 0.06).save(ROT / "design" / "favicon-forhandsvisning.png")
    print("favicon.svg, favicon.ico og apple-touch-icon.png er laget")


if __name__ == "__main__":
    main()
