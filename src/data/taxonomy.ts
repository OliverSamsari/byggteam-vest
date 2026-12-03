// Felles liste over arbeidstyper. Brukes av tjenester, prosjekter, filter og befaringsskjema,
// slik at de samme ordene går igjen overalt.

export const prosjekttyper = ['nybygg', 'tilbygg', 'rehabilitering', 'restaurering', 'tak', 'naering'] as const;
export type Prosjekttype = (typeof prosjekttyper)[number];

export const typeInfo: Record<Prosjekttype, { navn: string; flertall: string; tjeneste: string }> = {
  nybygg: { navn: 'Nybygg', flertall: 'Nybygg', tjeneste: 'nybygg' },
  tilbygg: { navn: 'Tilbygg og påbygg', flertall: 'Tilbygg og påbygg', tjeneste: 'tilbygg' },
  rehabilitering: { navn: 'Rehabilitering', flertall: 'Rehabilitering', tjeneste: 'rehabilitering' },
  restaurering: { navn: 'Restaurering', flertall: 'Restaurering', tjeneste: 'restaurering' },
  tak: { navn: 'Tak', flertall: 'Tak', tjeneste: 'tak' },
  naering: { navn: 'Næringsbygg', flertall: 'Næringsbygg', tjeneste: 'naeringsbygg' },
};

export const folkegrupper = ['ledelse', 'tomrer', 'laerling', 'kontor'] as const;
export type Folkegruppe = (typeof folkegrupper)[number];

export const stillingstyper = ['tomrer', 'laerling', 'annet'] as const;
export type Stillingstype = (typeof stillingstyper)[number];

export const stillingNavn: Record<Stillingstype, string> = {
  tomrer: 'Tømrer',
  laerling: 'Lærling',
  annet: 'Annet',
};
