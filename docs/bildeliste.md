# Bildeliste

> Status 2026-12-03: 44 bilder fra Facebook er lagt inn (se «I bruk» under).
> Prosjektene uten bilder (Saudalskleivane, Fonnebostkaien, takstein i Knarvik, kontorer på Dampen)
> vises ikke på siden. De dukker opp igjen av seg selv når de får et hovedbilde (`cover`).

## I bruk

Originalene ligger i `design/bilder-kilde/facebook/`.

| Bilde | Hvor |
|---|---|
| Enebolig med to glassgavler i snø | Prosjekt: Enebolig på Manger · forsidens hero (bilde 1, «Nytt») |
| Hovedgården i stillas med nytt tak | Prosjekt: Frekhaug hovedgård |
| Tårnet i blått stillasnett, kobber på mønet | Prosjekt: Hordabø kyrkje (hovedbilde) · utvalgte prosjekter på forsiden |
| Tårnet i rosa stillasnett med banneret | Prosjekt: Hordabø kyrkje (galleri) |
| Hvit kirke med skifertak i stillas | Tjeneste: Restaurering (hovedbilde). Hvilken kirke er ukjent |
| Maling av gammel dekor på verkstedet | Tjeneste: Restaurering (galleri) · forsidens hero (bilde 3, «For hånd») |
| To spissbuevinduer til Sæbø kyrkje | Sæbø-prosjektet (galleri). Teksten i bildet er skåret bort |
| Undertak og lekter med utsikt | Tjeneste: Tak |
| Glassfelt mot sjøen, hus under bygging | Tjeneste: Nybygg |
| Maling av kirkevindu fra stillaset | Jobb hos oss |
| Holmeknappen: nye stendere, gammel og ny konstruksjon, huset utvendig | Prosjekt: Holmeknappen. Husnummeret på det utvendige bildet er sladdet |
| Sæbø: kirken, råteskadet vindu, nye vinduer montert og tilpasset | Prosjekt: Sæbø kyrkje (hovedbilde og galleri). Teksten i bildene er skåret bort, bilskiltet sladdet |
| Sæbø: hilsenen fra taktekkeren, datert 1883 | 1883-blokken på forsiden og restaureringssiden · Sæbø-prosjektet |
| Vindusrammer til tørk på verkstedet | Forsidens verkstedstripe |
| Gammelt vindu settes i stand på benken | Tjeneste: Restaurering (galleri) |
| Takjobb: lekter, stillas med banner, ferdig tak | Tjeneste: Tak (galleri). Hvilket prosjekt er ukjent |
| Etterisolering, trelags vinduer og ny kledning (fire bilder) | Tjeneste: Rehabilitering (hovedbilde og galleri) |
| Kontor i Galteråsen (kollasj delt i tre) | Tjeneste: Næringsbygg og kontor (hovedbilde og galleri) |
| Garderobene på Nordhordland folkehøgskole (tre bilder) | Prosjekt: Garderobene på Nordhordland folkehøgskole |
| Uteareal: trapp, før og etter, ferdig terrasse (fem bilder) | Prosjekt: Nytt uteareal med terrasse (med før og etter) · Tjeneste: Tilbygg og påbygg (hovedbilde). Hvor er ukjent |
| Lygra: gamleskulen, kirken i stillas, stakittet, inngangsdør (fire bilder) | Prosjekt: Lygra kyrkje · gamleskulen i forsidens hero (bilde 2, «Gammelt») |
| Stillaset med Byggteam-banneret (fra takjobben) | Bakgrunn i «Har du et prosjekt på gang?» nederst på sidene |
| Gammelt vindu settes i stand på benken (samme som over) | Om oss, ved siden av «De fire som startet» (det finnes ingen portretter ennå) |
| Hovedgården i stillas med nytt tak (samme som over) | Om oss, øverst |
| Blåturen: gjengen i raftingbåten på Voss | Jobb hos oss, «Vi finner på ting sammen». Krever samtykke fra dem som er i båten |
| Jonas i døråpningen etter bestått svenneprøve | Lærlingsiden, «Fra lærling til svenn». Krever samtykke fra Jonas |

## Treflatene (mønster)

De to flatene som går igjen på siden, er ekte foto av malt panel, ikke tegnet i kode.

| Flate | Kilde | Lisens |
|---|---|---|
| Mørk (svartmalt stående panel) | [Black Painted Planks, Poly Haven](https://polyhaven.com/a/black_painted_planks) | CC0, fri bruk uten kreditering |
| Lys (hvitmalt staffpanel) | [White Planks Clean, Poly Haven](https://polyhaven.com/a/white_planks_clean) | CC0, fri bruk uten kreditering |

Originalene ligger i `design/bilder-kilde/monster/`. `python scripts/prep-monster.py` toner dem til koks og kalk
og lagrer dem i `src/assets/monster/`. Vil dere ha et annet mønster, bytt kildefilen og kjør skriptet på nytt.

Kilde: [facebook.com/byggteamvest](https://www.facebook.com/byggteamvest/). Sitatene er starten på innlegget,
så det er lett å finne igjen ved å søke på siden.

## Gangen videre

1. Jeg legger inn lenke til hvert bilde og hva det viser.
2. Du krysser av det som skal brukes.
3. Byggteam Vest bekrefter at bildene kan brukes, særlig bilder med ansatte, kunders hus og kirkene.
4. Først da lastes bildene ned og klargjøres med `scripts/prep-bilder.py`.
5. Til hero og de tre–fire viktigste prosjektene bør vi be om originalene. Facebook-versjonene er komprimerte.

## Forsiden

| Plass | Ønsket motiv | Kandidat |
|---|---|---|
| Hero, venstre («Vi bygger nytt») | Ferdig enebolig, hele huset, gjerne i terrenget | Overleveringen på Manger, eller Helleåsen ferdig utvendig |
| Hero, høyre («Og tar vare på det gamle») | Kirke eller hovedgård med stillas eller ferdig | Sæbø kyrkje, eller Frekhaug hovedgård |
| Verkstedstripen («Får du det ikke kjøpt, lager vi det») | Vindu på verkstedbenken, hender i arbeid | «Fin dag på verkstedet», «Hektiske dager på verkstedet» |

Alle tre plassene har nå ekte bilder.

## Prosjektene

| Prosjekt | Innlegg å hente bilder fra | Brukes |
|---|---|---|
| Frekhaug hovedgård | «Herlig driv om dagen. Kjekt arbeid på Frekhaug Hovedgård som får oppgradert fasade og nytt tak» · «Det gamle bygget på Frekhaug Hovedgård blir løfta fram att» (delt fra Avisa Nordhordland) · «Fin dag på verkstedet, vi lager nye vinduer til Frekhaug hovedgård» | [ ] |
| Sæbø kyrkje | «Flotte Sæbø Kyrkje har fått vedlikehold i sommer» · «Vi fikk fint besøk av STRILEN på Sæbø kyrkje» | [ ] |
| Lygra kyrkje | «Vi har kost oss med tømrerarbeider på vakre Lygra kyrkje» · «Her har vi restaurert overbygget på vakre Lygra kyrkje» · «Kyrkja, gamleskulen & utedoen i ny skrud» (delt innlegg, ikke firmaets egne bilder) | [ ] |
| Holmeknappen | «Vi er i full sving og restaurere det gamle pensjonatet på Holmeknappen» · «Byggteam Vest er så heldig å få lov til å være med på dette spennende prosjektet på Holmeknappen» | [ ] |
| Nordhordland folkehøgskule | «Rett etter jul monterte vi nye søyler på vestgard» · «Rett før påske var vi ferdige med våre arbeider i storsalen» · «Denne gangen er det 15 bad som skal fornyes» | [ ] |
| Enebolig på Manger | «Av de siste er overlevering av flott enebolig på Manger» | [ ] |
| Saudalskleivane | «Vi hadde totalentreprise på totalrenovering av denne eneboligen i Saudalskleivane» | [ ] |
| Hytte ved Fonnebostkaien | «Vi er på plass ved Fonnebostkaien» (før) · «Denne uken hadde vi ferdigstillelse av jobben ved Fonnebostkaien» (etter) | [ ] |
| Ny takstein i Knarvik | «Da har vi nettopp blitt ferdig med å bytte takstein på et hus i Knarvik» | [ ] |
| Kontorer på Dampen | «På Dampen i Knarvik har vi bygget flere kontorer for Industri Utvikling Vest AS» | [ ] |

## Flere innlegg med gode motiver

Ikke egne prosjektsider ennå, men nyttige til tjenestesidene og jobbsiden.

| Tema | Innlegg |
|---|---|
| Restaurering | Seim kyrkje («Då er stillaset tatt ned på Seim Kyrkje») · Hordabø kyrkje («Fint vær og arbeidet er i gang på flotte hordabø kyrkje») · bolverk i tømmer («Det hugges i tømmer og bolverket begynner virkelig og ta form») · gammel villa i Bergen («det ærefulle oppdraget med å restaurere en gammel Bergens villa») |
| Verkstedet | «Mye kjekt innom på verkstedet om dagen. Restaurering av 1700 talls dekor» |
| Tak | Skifer («Her er Fredrik og Vegard i god gang og remontere skiferstein») · torvtak av, takstein på («En utfordrende jobb med fjerning av gammelt torvtak») · Alverstraumen |
| Nybygg | Helleåsen («Eneboligen i Helleåsen tar form») · Frekhaug («Enebolig på Frekhaug klar til taktekker») · Knarvik (takstoler) · hytte med utsikt («Vi koser oss med bygging av denne flotte hytten») · takstoler med ferje |
| Rehabilitering | «Her har vi etterisolert med 10 cm, montert nye 3 lags vindu fra Lyssand og lagt ny kledning» |
| Tilbygg | Landsvik («totalentreprise på tilbygg og fornying») · Husebø (overlevering) |
| Næring | Mjåtveit næringspark · Galteråsen («I full gang med innredning av kontor i Galteråsen») |
| Jobb og miljø | Blåtur med rafting på Voss · kranselag · svenneprøvene (krever samtykke fra de som er avbildet) · fiskebeinsparkett |

## Brukes ikke

- Tre bilder fra oppstarten i Fløsvika (ferdighus). Ligger i `design/bilder-kilde/ikke-brukt/`

- Alt som gjelder Hedalm Anebyhus og ferdighus (Fløssvika, Leknes, Aksess, kjøkkentrekning)
- Bilder der privatpersoner, bilskilt eller husnummer er gjenkjennelige, uten samtykke
- Det ene bildet fra den gamle nettsiden (firmabilene, 2014): for gammelt og lavoppløselig
