import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from '../data/site';
import type { Prosjekttype } from '../data/taxonomy';

export type Prosjekt = CollectionEntry<'prosjekter'>;
export type Person = CollectionEntry<'folk'>;

/**
 * Prosjekter i visningsrekkefølge. Prosjekter uten forsidebilde vises ikke.
 * Med site.kunGodkjentInnhold vises bare de med samtykke.
 */
export async function hentProsjekter(type?: Prosjekttype): Promise<Prosjekt[]> {
  const alle = await getCollection(
    'prosjekter',
    (p) => Boolean(p.data.cover) && (!site.kunGodkjentInnhold || p.data.kundeSamtykke),
  );
  return alle
    .filter((p) => !type || p.data.type === type)
    .sort(
      (a, b) =>
        a.data.order - b.data.order ||
        (b.data.year ?? 0) - (a.data.year ?? 0),
    );
}

export async function hentFolk(): Promise<Person[]> {
  const alle = await getCollection('folk', (p) => !site.kunGodkjentInnhold || p.data.samtykke);
  return alle.sort((a, b) => a.data.order - b.data.order);
}

export async function hentTjenester() {
  return (await getCollection('tjenester')).sort((a, b) => a.data.order - b.data.order);
}

export async function hentStillinger(now = new Date()) {
  const alle = await getCollection('stillinger', (s) => s.data.aapen);
  return alle
    .filter((s) => !s.data.frist || s.data.frist.getTime() + 86_400_000 > now.getTime())
    .sort((a, b) => (a.data.frist?.getTime() ?? Infinity) - (b.data.frist?.getTime() ?? Infinity));
}

/** «Knarvik, Alver» / «Bergen» – stedslinjen som brukes på kort og i titler. */
export function stedslinje(p: Prosjekt): string {
  const { sted, kommune } = p.data;
  return (sted && sted !== kommune ? sted : kommune) ?? '';
}

export const datoFormat = new Intl.DateTimeFormat('nb-NO', { day: 'numeric', month: 'long', year: 'numeric' });

/** Størrelsen hovedbildet har øverst på prosjektsiden. Kortene bruker den til å hente bildet på forhånd. */
export const prosjektbildeSizes = '(min-width: 896px) 45vw, 100vw';
