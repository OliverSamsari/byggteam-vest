"""Lager nettversjoner av godkjenningsmerkene.

Kilder ligger i design/godkjenning-kilde/. Resultatet havner i public/godkjenning/:

- mesterbrev-{sort,hvit}.png / -320.webp      strek på transparent bakgrunn
- laerebedrift-{sort,hvit}.png / -320.webp    strek på transparent bakgrunn (rammen rundt er fjernet)
- sentralt-godkjent.png / -320.webp           den svarte ruten, beskåret så den hvite kanten er borte

«sort» brukes på lys bakgrunn, «hvit» på mørk (footer). Kjør fra prosjektroten:

    python scripts/make-godkjenninger.py
"""

from pathlib import Path

from PIL import Image

ROT = Path(__file__).resolve().parent.parent
KILDE = ROT / "design" / "godkjenning-kilde"
UT = ROT / "public" / "godkjenning"
WEB = 320  # px på lengste side for nettversjonen (holder til 2x skjerm ved 160 px visning)

LO, HI = 60, 215  # under LO = full strek, over HI = helt gjennomsiktig


def strek(kilde: Path, kant: int = 0) -> Image.Image:
    """Svart strek på hvit bunn -> alfakanal. kant = antall px som skjæres bort langs kantene først."""
    grå = Image.open(kilde).convert("L")
    if kant:
        grå = grå.crop((kant, kant, grå.width - kant, grå.height - kant))
    alfa = grå.point(lambda v: 255 if v <= LO else 0 if v >= HI else round(255 * (HI - v) / (HI - LO)))
    boks = alfa.point(lambda v: 255 if v > 40 else 0).getbbox()
    alfa = alfa.crop(boks)
    luft = round(max(alfa.size) * 0.02)
    lerret = Image.new("L", (alfa.width + 2 * luft, alfa.height + 2 * luft), 0)
    lerret.paste(alfa, (luft, luft))
    return lerret


def farget(alfa: Image.Image, farge: tuple[int, int, int]) -> Image.Image:
    bilde = Image.new("RGBA", alfa.size, farge + (0,))
    bilde.putalpha(alfa)
    return bilde


def lagre(bilde: Image.Image, navn: str) -> None:
    bilde.save(UT / f"{navn}.png", optimize=True)
    liten = bilde.copy()
    liten.thumbnail((WEB, WEB), Image.LANCZOS)
    liten.save(UT / f"{navn}-{WEB}.webp", quality=90, method=6)
    print(f"  {navn}: {bilde.size[0]}x{bilde.size[1]}, web {liten.size[0]}x{liten.size[1]}")


def main() -> None:
    UT.mkdir(parents=True, exist_ok=True)

    # Mesterbrev: stor fil (2400 px) – skaler ned før vi lager varianter
    mester = strek(KILDE / "mesterbrev.jpeg")
    mester.thumbnail((1200, 1200), Image.LANCZOS)
    lagre(farget(mester, (0, 0, 0)), "mesterbrev-sort")
    lagre(farget(mester, (255, 255, 255)), "mesterbrev-hvit")

    # Lærebedrift: har en tynn grå ramme langs kanten som skal bort
    laere = strek(KILDE / "laerebedrift.jpeg", kant=14)
    lagre(farget(laere, (0, 0, 0)), "laerebedrift-sort")
    lagre(farget(laere, (255, 255, 255)), "laerebedrift-hvit")

    # Sentralt godkjent: behold den svarte ruten, skjær bort den hvite kanten rundt
    sg = Image.open(KILDE / "sentralt-godkjent.jpeg").convert("RGB")
    mørk = sg.convert("L").point(lambda v: 255 if v < 60 else 0)
    x0, y0, x1, y1 = mørk.getbbox()
    sg = sg.crop((x0 + 2, y0 + 2, x1 - 2, y1 - 2)).convert("RGBA")
    lagre(sg, "sentralt-godkjent")


if __name__ == "__main__":
    main()
