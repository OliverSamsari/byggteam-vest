// Ansatte på kontaktsiden.
//
// EKSEMPEL: Navn, titler, telefon og e-post under er oppdiktet og står her bare for å vise
// hvordan listen blir. Bytt dem ut med de ekte, og sett «eksempel: false» på hver person.
// Så lenge «eksempel» er true, vises telefon og e-post som ren tekst (ikke klikkbare),
// og personen skjules helt når site.kunGodkjentInnhold er slått på.
//
// Telefon og e-post er valgfrie – la feltet stå tomt for dem som ikke skal ha det.
// Bilde: legg filen i src/assets/ansatte/, importer den øverst og sett «bilde: ola».
// Uten bilde vises et nøytralt avatar-ikon.
import type { ImageMetadata } from 'astro';
import { site } from './site';

export interface Ansatt {
  navn: string;
  tittel: string;
  telefon?: string;
  epost?: string;
  bilde?: ImageMetadata;
  eksempel?: boolean;
}

export const ansatte: Ansatt[] = [
  { navn: 'Ola Nordmann', tittel: 'Daglig leder', telefon: '000 00 001', epost: 'ola@byggteamvest.no', eksempel: true },
  { navn: 'Kari Hansen', tittel: 'Prosjektleder', telefon: '000 00 002', epost: 'kari@byggteamvest.no', eksempel: true },
  { navn: 'Per Olsen', tittel: 'Byggeleder', telefon: '000 00 003', eksempel: true },
  { navn: 'Anne Berg', tittel: 'Kontor og økonomi', epost: 'anne@byggteamvest.no', eksempel: true },
  { navn: 'Lars Dahl', tittel: 'Tømrer og bas', telefon: '000 00 004', eksempel: true },
  { navn: 'Ingrid Lie', tittel: 'Tømrer', eksempel: true },
  { navn: 'Jonas Vik', tittel: 'Tømrer', eksempel: true },
  { navn: 'Marte Sund', tittel: 'Lærling', eksempel: true },
];

// Daglig leder står som kontakt nederst på jobbsidene. Finnes det ingen (eller eksemplene er skjult),
// viser kortet firmaets vanlige telefon og e-post i stedet.
export const dagligLeder = ansatte.find(
  (a) => a.tittel.toLowerCase().startsWith('daglig leder') && (!a.eksempel || !site.kunGodkjentInnhold),
);
