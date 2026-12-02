import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'> & {
  date: Date;
  slug: string;
  url: string;
  parts: { year: string; month: string; day: string };
};

// Jekyll rule: front-matter date wins over the filename date; slug comes from the filename.
export async function getPosts(): Promise<Post[]> {
  const entries = await getCollection('blog', (p) => !p.data.draft);
  return entries
    .map((entry) => {
      const m = entry.id.match(/^(\d{4})-(\d{2})-(\d{2})-(.+)$/);
      if (!m) throw new Error(`Post filename must start with YYYY-MM-DD-: ${entry.id}`);
      const date = entry.data.date ?? new Date(`${m[1]}-${m[2]}-${m[3]}T00:00:00Z`);
      const iso = date.toISOString();
      const parts = { year: iso.slice(0, 4), month: iso.slice(5, 7), day: iso.slice(8, 10) };
      const slug = m[4];
      return {
        ...entry,
        date,
        slug,
        parts,
        url: `/blog/${parts.year}/${parts.month}/${parts.day}/${slug}/`,
      };
    })
    .sort((a, b) => b.date.getTime() - a.date.getTime());
}
