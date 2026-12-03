"""Lager de to kledningsflatene fra ekte treteksturer (Poly Haven, CC0).

Kilder i design/bilder-kilde/monster/:
  black_painted_planks_2k.jpg  -> src/assets/monster/kledning-mork.webp  (koks)
  white_planks_clean_2k.jpg    -> src/assets/monster/kledning-lys.webp   (kalk)

Teksturene er sømløse. Skriptet toner dem til fargene i designsystemet og demper kontrasten,
så tekst kan stå oppå. Kjør: python scripts/prep-monster.py
"""
from pathlib import Path
from PIL import Image, ImageFilter, ImageStat

ROT = Path(__file__).resolve().parent.parent
KILDE = ROT / "design" / "bilder-kilde" / "monster"
UT = ROT / "src" / "assets" / "monster"

# (kilde, ut, farge flaten skal ligge rundt, kontrast, uskarphet i px, bredde i px, kvalitet)
# Lav kontrast og litt uskarphet gjør flatene rolige, så tekst oppå er lett å lese.
FLATER = [
    ("black_painted_planks_2k.jpg", "kledning-mork.webp", (0x22, 0x22, 0x24), 0.3, 1.4, 1536, 68),
    ("white_planks_clean_2k.jpg", "kledning-lys.webp", (0xEF, 0xEC, 0xE6), 0.42, 1.6, 1280, 76),
]

def myk(bilde, radius):
    """Uskarphet som går rundt kantene, så flisen fortsatt er sømløs."""
    b, h = bilde.size
    m = int(radius * 4) + 2
    stor = Image.new("L", (b + 2 * m, h + 2 * m))
    for dx in (-b, 0, b):
        for dy in (-h, 0, h):
            stor.paste(bilde, (m + dx, m + dy))
    return stor.filter(ImageFilter.GaussianBlur(radius)).crop((m, m, m + b, m + h))


for kilde, ut, farge, kontrast, uskarphet, bredde, kvalitet in FLATER:
    graa = Image.open(KILDE / kilde).convert("L").resize((bredde, bredde), Image.LANCZOS)
    graa = myk(graa, uskarphet)
    middel = ImageStat.Stat(graa).mean[0]
    # Hver kanal: avviket fra middelverdien, dempet, lagt rundt fargen flaten skal ha
    kanaler = [
        graa.point([max(0, min(255, round((v - middel) * kontrast + k))) for v in range(256)])
        for k in farge
    ]
    UT.mkdir(parents=True, exist_ok=True)
    Image.merge("RGB", kanaler).save(UT / ut, "WEBP", quality=kvalitet, method=6)
    print(ut, (UT / ut).stat().st_size // 1024, "kB")
