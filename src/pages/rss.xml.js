import rss from '@astrojs/rss';
import { getPosts } from '../data/posts';

export async function GET(context) {
  const posts = await getPosts();
  return rss({
    title: 'Steven Tomlinson · Systems of Meaning',
    description: 'Build notes on architecture, identity, Stellar and AI agents.',
    site: context.site,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.subtitle,
      pubDate: p.date,
      link: p.url,
    })),
  });
}
