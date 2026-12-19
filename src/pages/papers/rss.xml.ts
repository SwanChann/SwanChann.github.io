import rss from '@astrojs/rss';
import { siteConfig } from '../../config/site';
import { getPaperNotes } from '../../utils/content';
import { entrySlug, withBase } from '../../utils/paths';

export async function GET(context: { site?: URL }) {
  const entries = await getPaperNotes();
  return rss({
    title: `${siteConfig.name} — 论文研读`,
    description: '具身智能与人工智能领域的论文研读和科研进展。',
    site: context.site ?? new URL(siteConfig.siteUrl),
    items: entries.map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.date,
      link: withBase(`/notes/${entrySlug(id)}/`),
      categories: data.tags,
    })),
    customData: `<language>${siteConfig.language}</language>`,
  });
}
