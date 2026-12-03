import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { prosjekttyper, folkegrupper, stillingstyper } from './data/taxonomy';

// Filer og mapper som starter med understrek (f.eks. _mal) er maler og blir ikke publisert.

const tjenester = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/tjenester' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      order: z.number().default(100),
      // Hvilken prosjekttype som vises nederst på siden og forhåndsvelges i befaringsskjemaet
      type: z.enum(prosjekttyper),
      inkluderer: z.array(z.string()).default([]),
      faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      // Hvilken del av bildet som skal vises når det beskjæres, f.eks. «50% 20%» (CSS object-position)
      coverFokus: z.string().optional(),
      gallery: z.array(z.object({ src: image(), alt: z.string() })).default([]),
    }),
});

const prosjekter = defineCollection({
  // Én mappe per prosjekt: src/content/prosjekter/<navn>/index.md + bildene ved siden av
  loader: glob({ pattern: '[^_]*/index.md', base: './src/content/prosjekter' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      type: z.enum(prosjekttyper),
      // Kan stå tomt når vi ikke vet hvor jobben er – da vises ikke sted
      kommune: z.string().optional(),
      sted: z.string().optional(),
      year: z.number().optional(),
      // Faktastripe – fyll bare ut det som er sikkert. Tomme felt vises ikke.
      arbeid: z.string().optional(), // kort: hva vi gjorde
      areal: z.string().optional(),
      byggetid: z.string().optional(),
      entreprise: z.string().optional(),
      oppdragsgiver: z.string().optional(),
      samarbeid: z.array(z.string()).default([]),
      presse: z
        .array(z.object({ kilde: z.string(), tittel: z.string().optional(), url: z.string().url().optional() }))
        .default([]),
      sitat: z.object({ tekst: z.string(), navn: z.string() }).optional(),
      featured: z.boolean().default(false),
      order: z.number().default(100),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      // Hvilken del av bildet som skal vises når det beskjæres, f.eks. «50% 20%» (CSS object-position)
      coverFokus: z.string().optional(),
      gallery: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      forEtter: z.object({ for: image(), forAlt: z.string(), etter: image(), etterAlt: z.string() }).optional(),
      // Har eier/kunde sagt ja til at prosjektet og bildene vises?
      kundeSamtykke: z.boolean().default(false),
    }),
});

const folk = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/folk' }),
  schema: ({ image }) =>
    z.object({
      navn: z.string(),
      rolle: z.string(),
      gruppe: z.enum(folkegrupper),
      bio: z.string().optional(),
      startaar: z.number().optional(),
      bilde: image().optional(),
      order: z.number().default(100),
      // Har personen sagt ja til å stå med navn (og bilde) på nettsiden?
      samtykke: z.boolean().default(false),
    }),
});

const stillinger = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/stillinger' }),
  schema: z.object({
    title: z.string(),
    type: z.enum(stillingstyper),
    summary: z.string(),
    frist: z.coerce.date().optional(),
    publisert: z.coerce.date().optional(),
    aapen: z.boolean().default(true),
  }),
});

export const collections = { tjenester, prosjekter, folk, stillinger };
