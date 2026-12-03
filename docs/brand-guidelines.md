# Brand Guidelines – Byggteam Vest v2.5

> Last updated: 2026-12-03
> Status: Utkast. Farger, typografi og logo er på plass. Tekster og løfter må bekreftes av Byggteam Vest (se `docs/innhold.md`).

## Quick Reference

| Element | Value |
|---------|-------|
| Primary Color | #222224 (koks) |
| Secondary Color | #18181A (dyp koks) |
| Accent Color | #D4A12A |
| Primary Font | Archivo (smal) – overskrifter 700, store tall 420 |
| Body Font | Schibsted Grotesk – brødtekst |
| Voice | Jordnær, presis, til å stole på |

Designretning: **«Nytt og gammelt»** – koks, oker og kalk. Koks og oker som bilene, arbeidstøyet og logoen;
kalk som kalkede vegger og linoljemalt panel. To treflater går igjen: svartmalt stående panel (det nye) og
hvitmalt staffpanel (det gamle). Begge er ekte foto, ikke tegnet i kode.

Uttrykket er rolig og stramt: lite tekst, hårlinjer i stedet for tykke streker. Bildene bærer siden.
Oker brukes på hovedknappen, små markører og **én** flate per side (jobb-stripen på forsiden).
Streker er alltid enkle: én tynn strek under sidetoppene, én okerstrek over overskriften i 1883-blokken og over hver milepæl. Ingen doble linjer.
Vintage-grepet er sepia på småbildene i tjenestelisten til de får fokus.

Forsidens hero fyller skjermen med ett bilde om gangen: det nye, det gamle og håndverket. Ingen ramme og lite
på flaten: overskrift, én setning, to knapper og en stille rad nederst som sier hva bildet er. Overskriften er
«Bygget for dem som kommer etter oss.», hentet fra hilsenen taktekkeren la igjen i 1883. Headeren ligger
gjennomsiktig over heroen, glir bort når man scroller ned og kommer tilbake når man scroller opp.

Bærende idé: **«Vi bygger nytt. Og tar vare på det gamle.»**

---

## 1. Color Palette

### Primary Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Koks | #222224 | rgb(34,34,36) | Stående kledning, «Heller ringe?»-kort, merkeflater. Samme farge som logoen |
| Koks Dark | #18181A | rgb(24,24,26) | All tekst, footer, mørke knapper, lekter i kledningsmønsteret |
| Koks Light | #2E2E31 | rgb(46,46,49) | Lysside på lekter i kledningsmønsteret |

### Accent Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Oker | #D4A12A | rgb(212,161,42) | Primærknapp, CTA-banner, aktiv meny, understrek på lenker. Eneste farge |
| Oker Light | #E2B84F | rgb(226,184,79) | Hover på primærknapp |

### Neutral Palette

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Hvit | #FFFFFF | rgb(255,255,255) | Sidebakgrunn |
| Kalk 50 | #F8F7F3 | rgb(248,247,243) | Hvitmalt liggende kledning, valgte skjemavalg |
| Kalk 100 | #F1EFEA | rgb(241,239,234) | Alternative seksjoner, CTA-flate |
| Kalk 300 | #DAD6CD | rgb(218,214,205) | Hårlinjer, panelskygge |
| Kalk 600 | #5C5852 | rgb(92,88,82) | Dempet tekst |

### Semantic Colors

| State | Hex | Usage |
|-------|-----|-------|
| Error | #B42318 | Feilmeldinger i skjema (alltid med tekst, aldri bare farge) |

### Accessibility

Kontrollregnet 2026-12-03:

- Koks Dark på hvit: 17.7:1 (AAA), på Panel: 16.4:1
- Kalk 600 på hvit: 7.1:1 (AAA), på Kalk 100: 6.2:1 (AA)
- Koks 900 på Kalk 100: 15.4:1 (AAA)
- Hvit på Koks: 15.9:1 (AAA)
- Oker på Koks: 6.8:1 (AA) – oker kan brukes som tekst og strek på mørk flate
- Koks Dark på Oker: 7.5:1 (AAA) – tekst på okerknapper er alltid mørk, aldri hvit
- Oker på hvit er **ikke** lesbar som tekst (2.4:1) – på lys bakgrunn brukes oker som flate eller understrek
- Feilrødt på hvit: 6.6:1 (AA)
- Fokusring: koks på lys bakgrunn, oker på mørk bakgrunn

---

## 2. Typography

### Font Stack

```css
--font-display: 'Archivo Variable', 'Arial Narrow', sans-serif;   /* font-stretch 68–78 %, vekt 750–850 */
--font-body: 'Schibsted Grotesk Variable', system-ui, sans-serif;
```

Begge fonter hostes lokalt via `@fontsource-variable` (ingen Google Fonts – personvern/GDPR).

### Type Scale

| Element | Size (Desktop) | Size (Mobile) | Weight | Line Height |
|---------|----------------|---------------|--------|-------------|
| Hero | 120px | 44px | 300 (stretch 64 %) | 0.96 |
| H1 | 72px | 44px | 700 (stretch 78 %) | 1.04 |
| H2 | 48px | 36px | 700 (stretch 78 %) | 1.04 |
| H3 | 24px | 24px | 650 | 1.15 |
| Store tall (milepæler, omtalesnitt) | 72–144px | 56–88px | 420 (stretch 62 %), 750 på Om oss | 0.8–1 |
| Lead | 21px | 21px | 400 | 1.5 |
| Body | 18px | 18px | 400 | 1.6 |
| Small | 14px | 14px | 400 | 1.5 |

Regler: ingen versaler i etiketter, ikke uthev enkeltord i overskrifter, maks ca. 70 tegn linjelengde.
Heroen settes lett og smal, i slekt med de store tallene. Tyngde (800) brukes bare i jobb-stripen og CTA-flaten. På Om oss er overskriftene kraftigere (700–750), fordi de står over et urolig bilde og skal leses fort.

---

## 3. Logo Usage

Logoen består av ordmerket **«Bygg Team VEST AS»**, **mesterikonet** og **www.byggteamvest.no**.
Kilde: `design/logo-kilde/original.jpeg`. Varianter lages med `python scripts/make-logo.py`
(fjerner bakgrunn og «Forhandler av Hedalm Anebyhus»).

### Variants

Hver farge finnes **med** og **uten** www.byggteamvest.no.

| Variant | Med URL | Uten URL | Use Case |
|---------|---------|----------|----------|
| Grå (#222224) | `byggteam-vest-gra-med-url.png` | `byggteam-vest-gra-uten-url.png` | Standard på lys bakgrunn |
| Sort (#000000) | `byggteam-vest-sort-med-url.png` | `byggteam-vest-sort-uten-url.png` | Svart-hvitt-trykk, stempel |
| Hvit | `byggteam-vest-hvit-med-url.png` | `byggteam-vest-hvit-uten-url.png` | Mørke flater og foto |

Filene ligger i `public/logo/`, også som `*-160.webp`/`*-160.png` (160 px høy) for web.

- **Uten URL:** nettsiden (header/footer), favicon-nære flater, små størrelser – URL-en blir uleselig under ca. 56 px logohøyde.
- **Med URL:** bannere, sosiale medier, trykk, bil- og skiltdekor – der folk trenger adressen.

Alle varianter har transparent bakgrunn. Originalen er lavoppløselig (554 px) –
**for trykk, skilt og bildekor må det skaffes vektorfil (SVG/EPS/PDF)** fra den som laget logoen.

### Clear Space

Minimum luft rundt logo = høyden på «VEST AS».

### Minimum Size

| Context | Minimum Height |
|---------|----------------|
| Digital, med URL | 56 px (URL-linjen blir uleselig under dette) |
| Digital, uten URL | 32 px |
| Trykk | 15 mm |

### Don'ts

- Ikke bruk grå eller sort variant på mørk bakgrunn – bruk hvit
- Ikke ta med «Forhandler av Hedalm Anebyhus» i logoen (egen forhandleromtale ved behov)
- Ikke strekk, roter, legg skygge eller endre fargene utover de tre variantene
- Mesterikonet er et fagmerke – bruk det kun som del av logoen, ikke alene som favicon/symbol

### Favicon og app-ikon

Monogrammet «BT» er B-en fra «Bygg» og T-en fra «Team», klippet ut av logoen. T-en står litt lavere enn B-en, slik som i logoen. Det er hvitt på en koks rute (`#222224`), så det synes både i lyse og mørke fanelinjer. Det brukes i `favicon.svg`, `favicon.ico` (16/32/48 px) og `apple-touch-icon.png` (180 px). Alle tre lages med `python scripts/make-favicon.py`.

---

## 4. Voice & Tone

### Brand Personality

| Trait | Description |
|-------|-------------|
| **Jordnær** | Snakker som en håndverker på befaring – vanlige ord, ingen byggfaglig sjargong uten forklaring |
| **Presis** | Konkret om hva som er gjort og hvor: «råteskadet tømmer i tårnet på Sæbø kyrkje» |
| **Til å stole på** | Lover bare det som holdes. Ingen superlativer |
| **Lokal** | Vestland, vær, fukt og vind er en del av fortellingen |

### Voice Chart

| Trait | We Are | We Are Not |
|-------|--------|------------|
| Jordnær | Direkte, vennlig, du-form | Kjekk, slangpreget |
| Presis | Konkret om pris, tid og ansvar | Vag, «vi fikser alt» |
| Til å stole på | Rolig og saklig | Selgende, overdrivende |
| Lokal | Stedsnavn, vestlandsvær | Turistbrosjyre |

### Tone by Context

| Context | Tone | Example |
|---------|------|---------|
| Marketing | Rett på sak, viser bredden | «Vi bygger nytt. Og tar vare på det gamle.» |
| Tjenestesider | Forklarende, trygg | «Vi tar ansvar for hele byggeprosessen, fra søknad til overlevering.» |
| Skjema/feil | Rolig, sier hva som må gjøres | «Skriv inn et telefonnummer, så vi kan ringe deg tilbake.» |
| Bekreftelse | Kort, konkret neste steg | «Takk, vi har fått forespørselen din. Vi ringer deg for å avtale befaring.» |

### Slik skriver de selv

Tekstene på siden skal høres ut som firmaets egne innlegg på Facebook. Kjennetegnene:

- Korte statusmeldinger i vi-form: hva som er gjort, og hvor
- Varme ord om bygget og arbeidet: «kjekt arbeid», «flotte Sæbø kyrkje», «vakre Lygra kyrkje», «vi koser oss»,
  «så heldige å få være med». Aldri om seg selv
- Tall og ting: 14 vinduer, 15 bad, 10 cm isolasjon. Ikke «kvalitet», «fokus», «skreddersydd» eller «totalleverandør»
- Vanlige setninger. Ingen ordtak, ingen «ikke bare, men også», ingen tankestreker som pynt
- Én tanke per setning. Les teksten høyt: høres den ut som noe en tømrer ville sagt på befaring, er den riktig

### Nøkkelbudskap

1. **Nytt og gammelt** – de samme tømrerne setter opp nye hus og restaurerer kirker og fredede bygg.
2. **Verkstedet** – vinduer repareres og lages for hånd hos oss. (Ikke skriv «med egne folk» eller «egne tømrere»; det sier seg selv.)
3. **Papirene i orden** – mesterbedrift, sentral godkjenning og godkjent lærebedrift, med lenke til registrene.

Løfter om svartid, pris eller fast kontaktperson brukes ikke før Byggteam Vest har bekreftet dem.

Hovedhandling overalt: **«Be om befaring»** (samme ord i knapp, skjema og bekreftelse).

### Prohibited Terms

| Avoid | Reason |
|-------|--------|
| Markedsledende | Udokumentert påstand |
| Best i Bergen | Udokumentert påstand |
| Sømløs | Tom frase |
| Helhetlige løsninger | Tom frase |
| Kvalitet i alle ledd | Sier ingenting – vis heller prosjekter |
| One-stop-shop | Engelsk lånord, bryter med jordnær tone |

---

## 5. Imagery Guidelines

### Photography Style

- **Lighting:** Naturlig vestlandslys, gjerne overskyet/mykt – ikke overdrevet HDR
- **Subjects:** Ekte prosjekter, ekte folk fra teamet, detaljer i treverk og håndverk
- **Color treatment:** Naturlige farger, litt dempet; unngå sterke filtre
- **Composition:** Hele bygg i kontekst (terreng, fjell, vær) + nære detaljer (skjøter, listverk)

### Illustrations / grafikk

- To treflater er det grafiske hovedelementet: svartmalt stående panel (`.kledning-mork`) og hvitmalt staffpanel (`.kledning-lys`). Begge er ekte, sømløse foto (Poly Haven, CC0), tonet til koks og kalk med `scripts/prep-monster.py`. Ingen mønstre tegnes i kode
- Prosjekter uten bilde vises ikke. Ansatte uten bilde får et nøytralt avatar-ikon på den mørke treflaten
- Streker er enkle og tynne: 1px under sidetoppene, 2px oker over overskriften i 1883-blokken og over milepælene på Om oss. Ingen doble linjer
- Kun merkevarefarger, flate farger, ingen gradienter utover svakt lysfall

### Icons

- Lucide-stil, 2px strek, outline, 24px grid
- Kun der de hjelper (telefon, meny) – ikke dekor

---

## 6. Design Components

### Buttons

| Type | Background | Text | Border Radius |
|------|------------|------|---------------|
| Primary | #D4A12A | #18181A | 2px |
| Secondary | Transparent, 1px kant i tekstfarge | Arver | 2px |

### Spacing Scale

| Token | Value | Usage |
|-------|-------|-------|
| xs | 4px | Tett |
| sm | 8px | Ikon/tekst |
| md | 16px | Standard |
| lg | 24px | Mellom elementer |
| xl | 32px | Grupper |
| 2xl | 48px | Seksjonshoder |
| section | 64–112px | Vertikal rytme mellom seksjoner |

### Border Radius

| Element | Radius |
|---------|--------|
| Knapper, felt | 2px |
| Bilder, flater | 0 |

### Prosjektsiden

- Øverst: mørk treflate med tittel og én setning til venstre, hovedbildet til høyre. Ingen ramme, ingen etiketter over tittelen
- Under: teksten til venstre og faktalisten til høyre (type, sted, arbeid, oppdragsgiver). På mobil kommer faktalisten først
- Før og etter vises som ett bilde med en okerstrek man drar i
- Galleriet er rader i bildenes egne formater. Et klikk åpner bildet stort, med piltaster og «Lukk»
- Nederst: lys treflate med «Alle prosjekter», «Mer om …» og neste prosjekt med bilde

### Overganger mellom sider

- Fra et prosjektkort til prosjektsiden flytter bildet seg fra kortet til toppen av siden (0,5 s). Resten toner over (0,3 s)
- Bildet beskjæres underveis, det strekkes aldri
- Kortet og prosjektsiden bruker de samme bildefilene, og bildet hentes når man peker på kortet, så det er klart når overgangen starter
- Ingen andre innganger eller animasjoner på prosjektsiden. Har besøkeren bedt om mindre bevegelse, byttes siden uten overgang
- Nettlesere uten støtte (eldre Firefox) får et vanlig sidebytte

---

## AI Image Generation

### Base Prompt Template

```
Documentary-style photograph from western Norway, overcast soft daylight, painted wooden houses with vertical board-and-batten cladding, charcoal (#222224) and ochre (#D4A12A) tones, white-painted historic timber buildings, slate grey sky, natural materials, no text, no letters, no logos
```

### Style Keywords

| Category | Keywords |
|----------|----------|
| **Lighting** | overcast, soft, natural Nordic daylight |
| **Mood** | solid, calm, trustworthy, crafted |
| **Composition** | rule of thirds, building in landscape context, close-up timber details |
| **Treatment** | natural, slightly muted, no heavy filters |
| **Aesthetic** | Scandinavian vernacular architecture, craftsmanship |

### Visual Don'ts

| Avoid | Reason |
|-------|--------|
| Stockfoto av smilende arbeidere med hjelm | Generisk, ikke troverdig |
| AI-genererte bilder presentert som egne prosjekter | Villedende – bruk kun ekte prosjektbilder i prosjektgalleriet |
| Sterke filtre, HDR | Bryter med rolig, ærlig tone |

---

## Changelog

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-12-03 | Første utkast basert på «Kledning»-retningen |
| 1.1 | 2026-12-03 | Ekte logo: transparente varianter i grå, sort og hvit |
| 1.2 | 2026-12-03 | Hver logovariant med og uten www.byggteamvest.no |
| 2.0 | 2026-12-03 | Kledningsgrønn byttet ut med koks. Ny bærende idé «Vi bygger nytt. Og tar vare på det gamle.» Nøkkelbudskap bygget på bekreftede fakta |
| 2.1 | 2026-12-03 | Roligere og mer eksklusivt: kalk i stedet for kald grå, lettere overskrifter, lette store tall, hårlinjer, dobbel linje som vintage-grep, CTA på kalk i stedet for oker, mindre tekst |
| 2.2 | 2026-12-03 | Mer trykk og mer tema: fullskjerms hero med bildeveksling og lett overskrift («Bygget for dem som kommer etter oss.»), header som følger scrollingen, bilder i tjenestelisten, jobb-stripe i oker, CTA over foto av stillaset |
| 2.3 | 2026-12-03 | Hero uten ramme, med omtaler og godkjenninger nederst og mørke kanter. Doble linjer er borte: én strek under sidetoppene. Ansatte på kontaktsiden med avatar på mørk kledning. «Med egne folk» er ute av språket |
| 2.4 | 2026-12-03 | Kledningsmønstrene tegnet i kode er byttet ut med ekte treteksturer. Om oss er laget på nytt: bilde øverst, én setning, tre milepæler, godkjenninger og de fire som startet. Tynne tall er gjort kraftigere. Hover på tjenesteradene tegner okerstreken langs bunnen av raden, ikke under teksten |
| 2.5 | 2026-12-03 | Prosjektsiden er laget på nytt: mørk topp med bilde, faktaliste ved siden av teksten, før og etter som skyvebilde, galleri med stor visning, neste prosjekt nederst. Bildet flytter seg fra kortet til prosjektsiden. Treflatene er dempet så tekst står rolig på dem. Verkstedstripen handler om tilpassede deler, ikke bare vinduer. 1883-blokken har fått en overskrift som forklarer seg selv. Ny del «Slik skriver de selv» etter gjennomgang av alle tekstene |
