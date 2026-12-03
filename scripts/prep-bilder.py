"""Klargjør bilder for et prosjekt.

Roterer riktig, skalerer til maks 2560 px, gir ryddige filnavn og fjerner all
metadata (GPS-posisjon, kameramodell, tidspunkt). Det siste er viktig for bilder
av kunders hus.

Bruk:
    python scripts/prep-bilder.py <mappe-med-originaler> <prosjektmappe>

Eksempel:
    python scripts/prep-bilder.py C:/bilder/saebo saebo-kyrkje

Bildene havner i src/content/prosjekter/<prosjektmappe>/ som 01.jpg, 02.jpg ...
Originalene røres ikke. Til slutt skrives linjene du kan lime inn under «gallery:».
"""

import sys
from pathlib import Path

from PIL import Image, ImageOps

MAKS = 2560
KVALITET = 86
TYPER = {".jpg", ".jpeg", ".png", ".webp", ".tif", ".tiff"}
ROT = Path(__file__).resolve().parent.parent / "src" / "content" / "prosjekter"


def klargjor(kilde: Path, mal: Path) -> None:
    with Image.open(kilde) as bilde:
        bilde = ImageOps.exif_transpose(bilde)  # roter etter kameraets retning
        bilde.thumbnail((MAKS, MAKS), Image.LANCZOS)
        if bilde.mode != "RGB":
            bilde = bilde.convert("RGB")
        # Nytt bilde uten info-felt: da følger verken EXIF, GPS eller fargeprofilnavn med
        rent = Image.new("RGB", bilde.size)
        rent.paste(bilde)
        rent.save(mal, "JPEG", quality=KVALITET, optimize=True, progressive=True)


def main() -> int:
    if len(sys.argv) != 3:
        print(__doc__)
        return 1

    kilde = Path(sys.argv[1])
    navn = sys.argv[2].strip("/\\")
    if not kilde.is_dir():
        print(f"Fant ikke mappen {kilde}")
        return 1
    if not navn or navn.startswith("_") or "/" in navn or "\\" in navn or ".." in navn:
        print("Prosjektmappen må være et enkelt navn, f.eks. saebo-kyrkje")
        return 1

    mal = ROT / navn
    mal.mkdir(parents=True, exist_ok=True)
    filer = sorted(f for f in kilde.iterdir() if f.suffix.lower() in TYPER)
    if not filer:
        print(f"Ingen bilder i {kilde} (støtter {', '.join(sorted(TYPER))})")
        return 1

    start = len(list(mal.glob("[0-9][0-9].jpg"))) + 1
    linjer = []
    for i, fil in enumerate(filer, start=start):
        ut = mal / f"{i:02d}.jpg"
        try:
            klargjor(fil, ut)
        except Exception as feil:  # ødelagt fil eller format Pillow ikke leser (f.eks. HEIC)
            print(f"  hoppet over {fil.name}: {feil}")
            continue
        print(f"  {fil.name} -> {ut.relative_to(ROT.parent.parent.parent)} ({ut.stat().st_size // 1024} kB)")
        linjer.append(f"  - src: ./{ut.name}\n    alt: Beskriv hva bildet viser")

    print("\nLim inn i index.md (og skriv en ordentlig bildetekst for hvert bilde):\n")
    print("gallery:\n" + "\n".join(linjer))
    return 0


if __name__ == "__main__":
    sys.exit(main())
