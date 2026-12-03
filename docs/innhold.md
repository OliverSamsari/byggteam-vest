# Innhold: hvor ting ligger og hva som må bekreftes

## Hvor redigerer jeg hva?

| Hva | Hvor |
|---|---|
| Telefon, e-post, adresse, åpningstider, antall ansatte | `src/data/site.ts` |
| Godkjenninger med lenker til registrene | `src/data/site.ts` (`godkjenninger`) |
| Stjerner og antall omtaler (Google, Facebook), sitater | `src/data/site.ts` (`omtaler`) – oppdateres for hånd |
| «Neste ledige befaring» | `src/data/site.ts` (`kapasitet`) – skjules selv etter tre uker |
| Skjemamottaker | `src/data/site.ts` (`forms`) |
| Bildene og overskriften i forsidens hero | `src/pages/index.astro` (`heroBilder`) og `src/components/Hero.astro` |
| Milepælene på «Om oss» (årstall og én linje) | `src/data/historie.ts` |
| Tjenester | `src/content/tjenester/*.md` |
| Prosjekter | `src/content/prosjekter/<navn>/index.md` + bildene i samme mappe |
| Folkene på «Om oss» (de fire som startet) | `src/content/folk/*.md` |
| Ansatte på kontaktsiden (navn, tittel, telefon, e-post, bilde) | `src/data/ansatte.ts` |
| Ledige stillinger | `src/content/stillinger/*.md` |
| Farger og skrift | `design/tokens.json`, deretter `npm run tokens` |

Filer og mapper som starter med understrek (`_mal`) er maler og vises ikke på nettsiden.

## Nytt prosjekt

1. Kopier mappen `src/content/prosjekter/_mal` og gi kopien et navn uten understrek, f.eks. `enebolig-knarvik`.
   Mappenavnet blir adressen: `/prosjekter/enebolig-knarvik`.
2. Klargjør bildene: `python scripts/prep-bilder.py C:/sti/til/originaler enebolig-knarvik`.
   Skriptet roterer, skalerer ned og **fjerner GPS og annen metadata**. Originalene røres ikke.
3. Fyll ut feltene i `index.md`. Felt du ikke er sikker på, lar du stå tomme – de vises da ikke.
   Hovedbildet (`cover`) vises i formatet 3:2. Står det viktige høyt eller lavt i bildet, styrer du utsnittet
   med `coverFokus`, f.eks. `coverFokus: 50% 15%` for å vise toppen.
4. Sett `kundeSamtykke: true` når eieren har sagt ja.

Et prosjekt uten hovedbilde (`cover`) vises ikke på siden. Har dere bilder fra før arbeidet, kan de legges i
`forEtter` (se malen), så vises de side om side under «Før og etter».

Regler for bilder: ingen gjenkjennelige privatpersoner, bilskilt eller husnummer uten samtykke.
Ingen AI-genererte «prosjektbilder». Ingenting fra Hedalm Anebyhus.

## Bilder på tjenestesidene

Tjenestene (`src/content/tjenester/*.md`) har de samme feltene: `cover`, `coverAlt`, `coverFokus` og `gallery`.
Bildene ligger i `src/content/tjenester/bilder/`. Bilder som brukes utenfor innholdet (forsidens verkstedstripe,
jobbsiden) ligger i `src/assets/bilder/`. Originalene fra Facebook ligger i `design/bilder-kilde/facebook/`.

## Ny person eller stilling

Kopier `_mal.md` i `src/content/folk/` eller `src/content/stillinger/`, gi filen et navn uten understrek og fyll ut.
En stilling forsvinner selv fra siden dagen etter fristen. Uten åpne stillinger står det at dere tar imot åpen søknad.

## Før publisering

- [ ] Sett `kunGodkjentInnhold: true` i `src/data/site.ts`. Da vises bare prosjekter med `kundeSamtykke: true`
      og personer med `samtykke: true`. I dag vises alt, uten noen merkelapp, så dette må gjøres før siden legges ut.
- [ ] Velg skjemamottaker og legg adressen i `forms.befaring.endpoint` og `forms.jobb.endpoint`.
      Uten adresse åpner skjemaene besøkerens e-postprogram (uten vedlegg).
- [ ] Gå gjennom listen under med Byggteam Vest.

## Må bekreftes av Byggteam Vest

Alt på siden bygger på offentlige registre og firmaets egne Facebook-innlegg. Dette er likevel ikke bekreftet:

**Fakta**
- Åpningstider (står tomt i dag og vises ikke)
- Hvilken adresse som skal stå: Rosslandsvegen 364C og «Bygghuset på Mjåtveit, 2. etasje»
- Kontaktperson for befaring og for jobbsøkere (`kontaktperson` i `site.ts`)
- Antall ansatte: 16 er hentet fra utdanning.no. Mesterbrev-registeret sier 11
- At de fire gründerne fortsatt jobber i firmaet, og hvilken tittel hver skal ha
- Arbeidsområdet «Nordhordland og Bergen»
- Kommune og sted for hvert prosjekt (satt ut fra Facebook-innleggene; Saudalskleivane er satt til Bergen)
- Oppstartsåret: siden sier 2013 («siden 2013», Om oss, tidslinjen). Brønnøysundregistrene oppgir stiftelsesdato 02.01.2014.
  Begge kan stemme (startet høsten 2013, registrert i januar), men dere må si hvilket år som skal stå
- At Tonny Andre Dale kan stå som «daglig leder og tømrermester», og at lenken til Mesterregisteret
  (mesterbrev.no) er den dere vil ha
- Navnet på skolen: vi skriver «Nordhordland folkehøgskole» i løpende tekst og som oppdragsgiver
- Sentral godkjenning: teksten sier «tømrerarbeid og montering av trekonstruksjoner, tiltaksklasse 1, gyldig til 22.12.2028»
  (hentet fra DiBKs register)

**Historier**
- Hilsenen fra taktekkeren, datert 1883, på Sæbø kyrkje: stemmer detaljene, og kan den brukes?
- Tidslinjen har bare tre punkter. Når flyttet dere til Mjåtveit? Første lærling? Første kirke?
- 1883-blokken sier at kirken ble bygget samme år som hilsenen ble skrevet. Stemmer det, og var det en taktekker som skrev den?
- Blåturen på jobbsiden: «til Voss, etter en uke med regn og mye vann i elva». Stemmer det?

**Tekster som lover noe**
- Teksten øverst på forsiden: «Godt håndverk som varer i generasjoner» og «… solid håndverk med omtanke for detaljene siden 2013»
- «Slik jobber vi» på forsiden og «Dette skjer etterpå» på befaringssiden
- Spørsmål og svar på tjenestesidene (f.eks. hva som skjer når dere finner råte, om kunden kan bo i huset under bygging)
- Lærlingsiden: at dere tar imot henvendelser direkte, og at lærekontrakten går via Opplæringskontoret for Nordhordland
- Lærlingsiden: svaret om søknad sier at eleven må registrere seg på vigo.no innen 1. mars også når avtalen er gjort
  direkte med dere, og at Opplæringskontoret følger opp. Hvem skriver under lærekontrakten hos dere?
- Lærlingsiden: «Flere av lærlingene våre har bestått svenneprøven hos oss. Jonas er en av dem.»
- Verkstedstripen på forsiden: at dere lager deler for hånd når de ikke finnes å få kjøpt («et vindu, en søyle eller en bjelke»)
- Personvernerklæringen, særlig hvor lenge henvendelser og søknader lagres

**Prosjektene**
- Hordabø kyrkje (ny side): hva som ble gjort, og når. Teksten bygger bare på bildene og at dere satte i stand vinduene
- Hvor utearealet med terrassen er (står uten sted nå)
- År, størrelse og byggetid mangler på alle. Feltene finnes og vises så snart de fylles ut
- Presseomtaler: Frekhaug hovedgård lenker til to saker i Avisa Nordhordland, og Sæbø kyrkje til én i Strilen.
  Alle tre ligger bak betalingsmur, så vi har bare lest overskrift og ingress. Strilen-saken handler om at dere
  satser på restaurering. At det er den fra besøket på Sæbø kyrkje, er sannsynlig, men ikke bekreftet
- Frekhaug hovedgård: at Nordhordland folkehøgskole er oppdragsgiver, og at hovedbygningen er fra 1780-årene
- Holmeknappen: om jobben fortsatt pågår, og hva som er gjort innvendig og utvendig
- Lygra: om gamleskulen og utedoen også var deres arbeid (teksten nevner bare kirken)
- Folkehøgskolen: siden handler nå bare om garderobene og dusjrommet, som er det bildene viser.
  Søylene, storsalen og badene er tatt ut til det finnes bilder av dem
- Samtykke fra eier for hvert prosjekt

**Omtaler**
- Tallene på forsiden (5,0 av 3 på Google, 5,0 av 6 på Facebook) er lagt inn for hånd 3. desember 2026
- Google-lenken går til et kartsøk. Den direkte lenken fra Google-bedriftsprofilen er bedre
- Vil dere ha med sitater, trengs teksten og et ja fra kunden (vises med fornavn og forbokstav)

**Ansatte på kontaktsiden**
- Listen er et eksempel med oppdiktede navn, telefonnumre og e-postadresser, og siden sier ikke at de er
  oppdiktet. Vi trenger de ekte: navn, tittel, og telefon og e-post for dem som skal ha det
- Bilde av hver ansatt. Til bildene kommer, vises et nøytralt avatar-ikon
- Eksempelpersonene skjules av seg selv når `kunGodkjentInnhold` slås på
- Nederst på «Jobb hos oss» og lærlingsiden står daglig leder som kontakt, med telefon og e-post. Kortet henter
  den i listen som har tittelen «Daglig leder», så i dag er det eksempelpersonen. Bytt til den ekte i
  `src/data/ansatte.ts`, så følger kortet med. Finnes det ingen daglig leder i listen, viser kortet firmaets
  vanlige telefon og e-post

**Bildene**
- At bildene kan brukes på nettsiden, og at de to ansatte som maler (verkstedet og stillaset) er med på det
- Hvilken kirke det er på restaureringssiden (hvit kirke med skifertak i stillas)
- Hvilket hus innebildet med glassfeltene mot sjøen på nybygg-siden er fra
- At den ansatte som setter i stand vindu på verkstedet (restaureringssiden og ved «De fire som startet» på Om oss), er med på det
- At den ansatte som maler dekor kan stå i forsidens hero (bilde tre i vekslingen)
- Portretter av de fire i «Folkene». Til da vises bare navn og rolle
- Hvor takjobben på tak-siden og rehabiliteringen med trelags vinduer er. Da kan de bli egne prosjektsider
  (rehabiliteringen: vinduer fra Lyssand, Neumann Bygg Frekhaug leverte vinduer og trelast)
- At dere har godkjent energirådgiver (står nå på rehabiliteringssiden, hentet fra Facebook)
- Jonas på lærlingsiden: at han er med på at bildet og navnet står der
- Raftingbildet på jobbsiden: at de som er i båten er med på det. Ansiktene er godt synlige

**Mangler helt**
- Bilder til de fleste prosjektene (se `docs/bildeliste.md`)
- Kundeuttalelser. Feltet `sitat` finnes på prosjektene, men brukes ikke før vi har ekte uttalelser
- Vektorfil av logoen
