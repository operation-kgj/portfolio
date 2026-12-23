import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per project in src/content/projetos/. Each one is a card on the home page.
// Check every number in the report itself and always name its period.
const textos = {
  titulo: z.string(),
  // What the screenshot shows, for people who cannot see it
  alt: z.string(),
  pergunta: z.string(),
  resposta: z.string(),
  decisao: z.string(),
  dados: z.string(),
};

const projetos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projetos' }),
  schema: z.object({
    ...textos,
    // Public address of the report ("Publish to web"). Anyone can read the data behind it:
    // public or synthetic data only.
    link: z.url(),
    // Screenshot in public/fotos/: <foto>.webp (1440x810) and <foto>-840.webp. See `npm run foto`.
    foto: z.string(),
    // Lower numbers appear first
    ordem: z.number().default(100),
    en: z.object(textos),
  }),
});

export const collections = { projetos };
