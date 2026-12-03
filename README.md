# Byggteam Vest – nettside

Nettsiden til Byggteam Vest AS, tømrere og byggmester på Frekhaug.
Bygget med [Astro](https://docs.astro.build) og Tailwind 4. Alt genereres som statiske filer.

## Kom i gang

```sh
npm install
npx astro dev --background   # utviklingsserver (stopp med: npx astro dev stop)
npm run build                # bygger til dist/
npm run preview              # ser på den ferdige byggen
```

## Hvor ting ligger

```
design/tokens.json        farger, skrift og mål – kilden til src/styles/tokens.css (npm run tokens)
design/banners/           delebilde og bannere for Facebook og Instagram (bash design/banners/export.sh)
docs/brand-guidelines.md  farger, typografi, logo og tone
docs/innhold.md           hvordan innhold redigeres + hva som må bekreftes før publisering
docs/bildeliste.md        hvilke bilder vi ønsker fra Facebook, per prosjekt
public/_redirects         videresending fra adressene på den gamle siden
scripts/make-logo.py      lager logovariantene fra design/logo-kilde/
scripts/prep-bilder.py    klargjør prosjektbilder og fjerner GPS/metadata
scripts/make-favicon.py   lager favicon og app-ikon (BT-monogram) fra logoen
scripts/make-godkjenninger.py  lager godkjenningsmerkene fra design/godkjenning-kilde/
src/data/site.ts          firmainfo, godkjenninger, skjemamottaker
src/content/              tjenester, prosjekter, folk og stillinger
src/components/           byggeklossene
src/pages/                sidene
src/scripts/skjema.ts     steg, validering og sending for skjemaene
```

## Sider

`/` · `/tjenester` (+ seks undersider) · `/prosjekter` (+ én side per prosjekt) · `/om-oss` · `/jobb` ·
`/jobb/laerling` · `/befaring` · `/kontakt` · `/personvern` · takkesider for de to skjemaene.

## Skjema

Skjemaene er vanlige HTML-skjema som virker uten JavaScript. Mottaker settes i `src/data/site.ts` under `forms`.
Så lenge feltet er tomt, åpner skjemaet besøkerens e-postprogram med svarene ferdig utfylt.
Med en adresse sendes skjemaet dit som `multipart/form-data`, og besøkeren sendes videre til takkesiden.

Grenser som håndheves i nettleseren: befaring maks 5 bilder (8 MB per bilde, 15 MB til sammen), jobb maks én CV på 5 MB.
Mottakeren må håndheve de samme grensene.

## Før publisering

Se sjekklisten i [docs/innhold.md](docs/innhold.md).
