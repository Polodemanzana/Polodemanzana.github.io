import type { CollectionEntry } from 'astro:content';
import { getCollection } from 'astro:content';
import { getCategory } from '../data/fieldnotes';

export interface FieldNote {
  entry: CollectionEntry<'writeups'>;
  slug: string;
  code: string;
  title: string;
  summary: string;
  date: Date;
  category: string;
  categoryLabel: string;
  categoryCode: string;
  tags: string[];
  readingMinutes: number;
  cover?: string;
  coverAlt: string;
  draft: boolean;
}

function estimateReading(entry: CollectionEntry<'writeups'>): number {
  const words = (entry.body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function toFieldNote(entry: CollectionEntry<'writeups'>, code: string): FieldNote {
  const category = getCategory(entry.data.category);
  return {
    entry,
    slug: entry.id,
    code,
    title: entry.data.title,
    summary: entry.data.summary,
    date: entry.data.date,
    category: entry.data.category,
    categoryLabel: category?.label ?? entry.data.category,
    categoryCode: category?.code ?? 'FN-C0',
    tags: entry.data.tags,
    readingMinutes: entry.data.readingTime ?? estimateReading(entry),
    cover: entry.data.cover,
    coverAlt: entry.data.coverAlt,
    draft: entry.data.draft,
  };
}

export function formatNoteDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

/**
 * Public notes: published entries plus intentional public drafts
 * (`draft: true` with `publicDraft: true`). Demo/template entries and internal drafts
 * without `publicDraft` are never listed. Codes are assigned by publication order:
 * oldest note is FN-001. Use `noteId` in frontmatter to override the automatic code.
 */
export async function getFieldNotes(): Promise<{ notes: FieldNote[]; newestFirst: FieldNote[] }> {
  const published = (await getCollection('writeups'))
    .filter((post) => !post.data.demo && (!post.data.draft || post.data.publicDraft))
    .sort(
      (a, b) =>
        +a.data.date - +b.data.date ||
        (a.data.noteId ?? a.id).localeCompare(b.data.noteId ?? b.id),
    );

  const notes: FieldNote[] = published.map((entry, index) =>
    toFieldNote(entry, entry.data.noteId ?? `FN-${String(index + 1).padStart(3, '0')}`),
  );

  return { notes, newestFirst: [...notes].reverse() };
}

/**
 * Internal drafts for local review only. Never use this helper in a public route.
 * Demo/template entries and intentional public drafts are excluded.
 */
export async function getDraftNotes(): Promise<FieldNote[]> {
  const drafts = (await getCollection('writeups'))
    .filter((post) => post.data.draft && !post.data.demo && !post.data.publicDraft)
    .sort(
      (a, b) =>
        +a.data.date - +b.data.date ||
        (a.data.noteId ?? '').localeCompare(b.data.noteId ?? ''),
    );

  return drafts.map((entry, index) =>
    toFieldNote(entry, entry.data.noteId ?? `FN-D${String(index + 1).padStart(2, '0')}`),
  );
}
