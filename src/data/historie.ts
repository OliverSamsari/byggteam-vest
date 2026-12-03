// Milepælene på «Om oss»: et årstall og én kort linje. Bare ting som er bekreftet står her.
// Byggteam Vest bør fylle på med flere år (første lærling, flytting til Mjåtveit, første kirke …).

export interface Milepael {
  aar: string;
  tittel: string;
}

export const historie: Milepael[] = [
  { aar: '2013', tittel: 'Fire tømrere starter Byggteam Vest på Frekhaug' },
  { aar: '2018', tittel: 'Kåret til gasellebedrift av Dagens Næringsliv' },
  { aar: 'I dag', tittel: 'Rundt 16 ansatte, fire lærlinger og verksted på Mjåtveit' },
];
