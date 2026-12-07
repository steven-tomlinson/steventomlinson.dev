import { site, offers, experienceLine } from '../data/site';
import { getPosts } from '../data/posts';

export async function GET() {
  const posts = await getPosts();
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    experienceLine,
    '',
    '## Services',
    ...offers.map((o) => `- [${o.name}](${site.url}/services/#${o.id}): ${o.price}, ${o.duration.toLowerCase()}. ${o.summary}`),
    '',
    '## Pages',
    `- [About](${site.url}/about/)`,
    `- [Contact / book a call](${site.url}/contact/)`,
    `- [Résumé](${site.url}/resume/)`,
    `- [AI projects](${site.url}/ai-projects/)`,
    `- [Lumenals case study: a one-person, AI-augmented studio](${site.url}/lumenals/)`,
    '',
    '## Blog',
    ...posts.map((p) => `- [${p.data.title}](${site.url}${p.url})`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
