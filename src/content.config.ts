import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { FIELD_NOTE_CATEGORY_SLUGS } from './data/fieldnotes';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    code: z.string().default('EXP'),
    name: z.string(),
    category: z.string().default('Personal project'),
    description: z.string(),
    overview: z.array(z.string()).default([]),
    tech: z.array(z.string()).default([]),
    problem: z.string().default(''),
    contribution: z.string().default(''),
    highlights: z.array(z.string()).default([]),
    status: z.string().default(''),
    repo: z.string().optional(),
    docs: z.string().optional(),
    image: z.string().optional(),
    imageAlt: z.string().default(''),
    imageCaption: z.string().default(''),
    imageWidth: z.number().int().positive().default(1440),
    imageHeight: z.number().int().positive().default(900),
    screenshots: z
      .array(
        z.object({
          src: z.string(),
          alt: z.string(),
          caption: z.string().default(''),
          code: z.string().default(''),
          module: z.string().default(''),
        }),
      )
      .default([]),
    architecture: z.array(z.string()).default([]),
    decisions: z.array(z.string()).default([]),
    accent: z.enum(['signal', 'warm']).default('signal'),
    order: z.number().default(10),
    draft: z.boolean().default(false),
  }),
});

const labs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/labs' }),
  schema: z.object({
    code: z.string().regex(/^HL-\d{2}$/),
    title: z.string(),
    summary: z.string(),
    status: z.string().default('Documented'),
    category: z.string().default('Systems lab'),
    technologies: z.array(z.string()).default([]),
    repo: z.string().url().optional(),
    repoLabel: z.string().default('Public repository'),
    order: z.number().default(10),
    draft: z.boolean().default(false),
    overview: z.string(),
    objective: z.string(),
    environment: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    architecture: z.string(),
    flow: z
      .array(z.object({ label: z.string(), detail: z.string().default('') }))
      .default([]),
    configuration: z.array(z.string()).default([]),
    experiments: z.array(z.string()).default([]),
    findings: z.array(z.string()).default([]),
    lessons: z.array(z.string()).default([]),
    relatedFieldNotes: z.string().default(''),
  }),
});

const writeups = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writeups' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    category: z.enum(FIELD_NOTE_CATEGORY_SLUGS),
    tags: z.array(z.string()).default([]),
    readingTime: z.number().int().positive().optional(),
    noteId: z.string().regex(/^FN-\d{3}$/).optional(),
    cover: z.string().optional(),
    coverAlt: z.string().default(''),
    demo: z.boolean().default(false),
    draft: z.boolean().default(false),
    publicDraft: z.boolean().default(false),
  }),
});

const sentinel = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/sentinel' }),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    status: z.string(),
    teamSize: z.number(),
    teamNote: z.string(),
    repo: z.string().url(),
    overview: z.array(z.string()).default([]),
    role: z.object({
      title: z.string(),
      summary: z.string().default(''),
      responsibilities: z.array(z.string()).default([]),
      coordination: z.array(z.string()).default([]),
    }),
    architecture: z
      .array(
        z.object({
          name: z.string(),
          tools: z.string().default(''),
          text: z.string().default(''),
        }),
      )
      .default([]),
    areas: z
      .array(
        z.object({
          name: z.string(),
          description: z.string().default(''),
          technologies: z.array(z.string()).default([]),
        }),
      )
      .default([]),
    crossCutting: z
      .array(
        z.object({
          name: z.string(),
          description: z.string().default(''),
          technologies: z.array(z.string()).default([]),
        }),
      )
      .default([]),
    workflow: z.array(z.string()).default([]),
    objectives: z.array(z.string()).default([]),
    implemented: z.array(z.string()).default([]),
    inDevelopment: z.array(z.string()).default([]),
    planned: z.array(z.string()).default([]),
    statusReviewed: z.string().default(''),
    metricsTarget: z.array(z.string()).default([]),
    metricsResults: z.array(z.string()).default([]),
    documents: z
      .array(
        z.object({
          label: z.string(),
          url: z.string().url(),
          description: z.string().default(''),
        }),
      )
      .default([]),
    screenshots: z.array(z.string()).default([]),
    decisions: z.array(z.string()).default([]),
  }),
});

export const collections = { projects, labs, writeups, sentinel };
