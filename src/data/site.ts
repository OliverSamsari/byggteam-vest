// Sentral firmainformasjon. Alt her er hentet fra offentlige registre (Brønnøysund,
// Sentral godkjenning, Mesterbrev, utdanning.no) eller firmaets egne kanaler.
// Felt som står tomme er ikke bekreftet ennå – komponentene hopper over dem.
// Se docs/innhold.md for hva Byggteam Vest må bekrefte før publisering.

export const site = {
  name: 'Byggteam Vest AS',
  shortName: 'Byggteam Vest',
  tagline: 'Tømrere og byggmester på Frekhaug',
  description:
    'Byggteam Vest er tømrere og byggmester på Frekhaug. Vi bygger nytt, bygger på og restaurerer eldre bygg i Nordhordland og Bergen.',
  url: 'https://www.byggteamvest.no',
  phone: '993 87 799',
  email: 'post@byggteamvest.no',
  address: {
    street: 'Rosslandsvegen 364C',
    postalCode: '5918',
    city: 'Frekhaug',
    note: 'Bygghuset på Mjåtveit, 2. etasje',
    kommune: 'Alver',
    // Koordinater fra Kartverkets adresseregister
    lat: 60.517582,
    lon: 5.210859,
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Rosslandsvegen+364C%2C+5918+Frekhaug',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=60.517582%2C5.210859',
  },
  orgNr: '913 076 982',
  founded: 2013,
  serviceArea: 'Nordhordland og Bergen',
  openingHours: '', // ikke bekreftet
  social: {
    facebook: 'https://www.facebook.com/byggteamvest/',
    instagram: '',
  },

  // Hvem som ringer tilbake. Tomt navn = «vi» brukes i tekstene.
  kontaktperson: {
    befaring: { navn: '', rolle: '' },
    jobb: { navn: '', rolle: '' },
  },

  // Tall som vises på forsiden og «Om oss». Kilde: utdanning.no og Brønnøysund.
  tall: {
    ansatte: 16,
    laerlinger: 4,
  },

  // Vises som «Neste ledige befaring: …». La teksten stå tom for å skjule den.
  // Skjules automatisk når «oppdatert» er eldre enn tre uker, så den aldri blir stående utdatert.
  kapasitet: {
    tekst: '',
    oppdatert: '', // ÅÅÅÅ-MM-DD
  },

  // Skjema. Tomt endepunkt = skjemaet åpner besøkerens e-postprogram i stedet
  // (uten vedlegg). Når leverandør er valgt, lim inn adressen her – ingenting annet endres.
  forms: {
    befaring: { endpoint: '' },
    jobb: { endpoint: '' },
  },

  // Sett til true før publisering: da vises bare prosjekter og personer
  // som har samtykke registrert (kundeSamtykke / samtykke i innholdsfilene).
  kunGodkjentInnhold: false,
} as const;

export interface Godkjenning {
  tittel: string;
  detalj: string;
  kilde: string;
  url: string;
  /** Merket. «lys» brukes på lys bakgrunn, «mork» på mørk. Lages med scripts/make-godkjenninger.py */
  ikon: { lys: string; mork: string; width: number; height: number };
}

export const godkjenninger: Godkjenning[] = [
  {
    tittel: 'Mesterbedrift',
    detalj: 'Daglig leder Tonny Andre Dale er tømrermester.',
    kilde: 'Mesterregisteret',
    url: 'https://www.mesterbrev.no/mesterregister/',
    ikon: {
      lys: '/godkjenning/mesterbrev-sort-320.webp',
      mork: '/godkjenning/mesterbrev-hvit-320.webp',
      width: 320,
      height: 268,
    },
  },
  {
    tittel: 'Sentral godkjenning',
    detalj: 'Utførende: tømrerarbeid og montering av trekonstruksjoner, tiltaksklasse 1. Gyldig til 22.12.2028.',
    kilde: 'Direktoratet for byggkvalitet',
    url: 'https://sgregister.dibk.no/enterprises/913076982',
    ikon: {
      lys: '/godkjenning/sentralt-godkjent-320.webp',
      mork: '/godkjenning/sentralt-godkjent-320.webp',
      width: 320,
      height: 316,
    },
  },
  {
    tittel: 'Godkjent lærebedrift',
    detalj: 'Godkjent lærebedrift i tømrerfaget. Medlem av Opplæringskontoret for Nordhordland.',
    kilde: 'utdanning.no',
    url: 'https://utdanning.no/finnlarebedrift/bedrift/913076982/',
    ikon: {
      lys: '/godkjenning/laerebedrift-sort-320.webp',
      mork: '/godkjenning/laerebedrift-hvit-320.webp',
      width: 319,
      height: 320,
    },
  },
];

export const nav = [
  { label: 'Tjenester', href: '/tjenester' },
  { label: 'Prosjekter', href: '/prosjekter' },
  { label: 'Om oss', href: '/om-oss' },
  { label: 'Jobb hos oss', href: '/jobb' },
  { label: 'Kontakt', href: '/kontakt' },
] as const;

export const phoneHref = `tel:+47${site.phone.replace(/\s/g, '')}`;
export const emailHref = `mailto:${site.email}`;

/** «Neste ledige befaring»-teksten, eller null når den mangler eller er for gammel. */
export function gjeldendeKapasitet(now = new Date()): string | null {
  const { tekst, oppdatert } = site.kapasitet;
  if (!tekst || !oppdatert) return null;
  const alder = (now.getTime() - new Date(oppdatert).getTime()) / 86_400_000;
  return alder >= 0 && alder <= 21 ? tekst : null;
}

// Omtaler fra kunder. Oppdateres for hånd når det kommer nye: endre snitt og antall,
// og legg gjerne inn sitater (bare fornavn og forbokstav i etternavnet).
// Lenkene går til omtalene, så besøkende kan lese dem der.
export interface Omtalekilde {
  navn: 'Google' | 'Facebook';
  snitt: number;
  antall: number;
  url: string;
}
export interface Sitat {
  tekst: string;
  navn: string;
  kilde: Omtalekilde['navn'];
}

export const omtaler: { kilder: Omtalekilde[]; sitater: Sitat[]; oppdatert: string } = {
  kilder: [
    {
      navn: 'Google',
      snitt: 5,
      antall: 3,
      // Bytt gjerne til den direkte lenken fra Google-bedriftsprofilen («Del» eller «Be om omtaler»)
      url: 'https://www.google.com/maps/search/?api=1&query=Byggteam+Vest+AS%2C+Rosslandsvegen+364C%2C+Frekhaug',
    },
    { navn: 'Facebook', snitt: 5, antall: 6, url: 'https://www.facebook.com/byggteamvest/reviews' },
  ],
  sitater: [],
  oppdatert: '2026-12-03',
};
