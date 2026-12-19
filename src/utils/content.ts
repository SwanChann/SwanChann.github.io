import { getCollection, type CollectionEntry } from 'astro:content';
import { entrySlug, withBase } from './paths';

export const contentCollections = [
  'writing',
  'notes',
  'projects',
  'research',
  'experience',
  'daily',
] as const;

export type ContentCollection = (typeof contentCollections)[number];
export type AnyContentEntry = CollectionEntry<ContentCollection>;

export type ContentRecord = {
  collection: ContentCollection;
  id: string;
  path: string;
  title: string;
  description: string;
  tags: string[];
  status: 'seed' | 'growing' | 'mature' | 'evergreen';
  draft: boolean;
  featured: boolean;
  date?: Date;
  updated?: Date;
  type?: string;
  topic?: string;
  category?: string;
};

type SharedData = {
  title: string;
  description: string;
  tags: string[];
  status: ContentRecord['status'];
  draft: boolean;
  featured: boolean;
  date?: Date;
  updated?: Date;
  startDate?: Date;
  type?: string;
  topic?: string;
  category?: string;
};

export const collectionLabels: Record<ContentCollection, string> = {
  writing: '文章',
  notes: '笔记',
  projects: '项目',
  research: '研究',
  experience: '经验',
  daily: 'AI 日报',
};

const subtypeLabels: Record<string, string> = {
  til: '今日所学',
  debug: '调试',
  paper: '论文',
  tool: '工具',
  concept: '概念',
  learning: '学习',
  setup: '配置',
  debugging: '调试',
  deployment: '部署',
  environment: '环境',
  workflow: '工作流',
  tooling: '工具',
  infrastructure: '基础设施',
};

export function formatSubtype(value?: string): string | undefined {
  return value ? subtypeLabels[value] ?? value : undefined;
}

export function isVisible(data: { draft: boolean }): boolean {
  return import.meta.env.DEV || !data.draft;
}

export async function getVisibleEntries<C extends ContentCollection>(
  collection: C,
): Promise<CollectionEntry<C>[]> {
  const entries = await getCollection(collection);
  return entries.filter((entry) => isVisible(entry.data));
}

// The paper index is a view of Notes. Each article keeps its original URL.
export async function getPaperNotes() {
  const notes = await getVisibleEntries('notes');
  return sortByRecent(notes.filter((entry) => entry.data.type === 'paper'));
}

export function contentDate(data: SharedData): Date | undefined {
  return data.updated ?? data.date ?? data.startDate;
}

// Glob traversal order differs across operating systems. Keep equal-date entries
// (and their previous/next links) stable in local and production builds.
function compareKeys(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

export function sortByRecent<T extends AnyContentEntry>(entries: T[]): T[] {
  return [...entries].sort((a, b) => {
    const first = contentDate(a.data as SharedData)?.getTime() ?? 0;
    const second = contentDate(b.data as SharedData)?.getTime() ?? 0;
    return second - first || compareKeys(a.id, b.id);
  });
}

export function sortProjects<T extends CollectionEntry<'projects'>>(entries: T[]): T[] {
  return [...entries].sort((a, b) => {
    if (a.data.featured !== b.data.featured) return a.data.featured ? -1 : 1;
    return (b.data.startDate?.getTime() ?? 0) - (a.data.startDate?.getTime() ?? 0)
      || compareKeys(a.id, b.id);
  });
}

export function toContentRecord(
  collection: ContentCollection,
  entry: AnyContentEntry,
): ContentRecord {
  const data = entry.data as SharedData;
  return {
    collection,
    id: entry.id,
    path: withBase(`/${collection}/${entrySlug(entry.id)}/`),
    title: data.title,
    description: data.description,
    tags: data.tags,
    status: data.status,
    draft: data.draft,
    featured: data.featured,
    date: data.date ?? data.startDate,
    updated: data.updated,
    type: data.type,
    topic: data.topic,
    category: data.category,
  };
}

export async function getAllVisibleContent(): Promise<ContentRecord[]> {
  const groups = await Promise.all(
    contentCollections.map(async (collection) => {
      const entries = await getVisibleEntries(collection);
      return entries.map((entry) => toContentRecord(collection, entry as AnyContentEntry));
    }),
  );

  return groups.flat().sort((a, b) => {
    const first = (a.updated ?? a.date)?.getTime() ?? 0;
    const second = (b.updated ?? b.date)?.getTime() ?? 0;
    return second - first || compareKeys(`${a.collection}/${a.id}`, `${b.collection}/${b.id}`);
  });
}

export function estimateReadingTime(body: string): number {
  const latinWords = body.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g)?.length ?? 0;
  const cjkCharacters = body.match(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/gu)?.length ?? 0;
  return Math.max(1, Math.ceil((latinWords + cjkCharacters / 2) / 220));
}
