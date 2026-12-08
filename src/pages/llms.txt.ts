import { site, offers, quickOffers, experienceLine, profile, liveWork } from '../data/site';
import { getPosts } from '../data/posts';

export async function GET() {
  const posts = await getPosts();
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    profile.summary,
    '',
    experienceLine,
    '',
    `Location: ${site.location}. Works remotely with businesses across the US. Contact: ${site.url}/contact/`,
    '',
    '## Featured project: Pakana',
    `- [Pakana](https://pakana.net): construction payment software for Clark County, Nevada, designed and built by ${site.name}. Payment requests, Nevada lien notices, lien waivers and approvals in one workflow; the owner approves, a licensed professional releases the payment, and Pakana never holds the money or a key that can move it. Status: in testing, does not handle real money yet.`,
    `- [Pakana case study](${site.url}/pakana/): how it works, how it is built, and what is left before it handles funds.`,
    '',
    '## Products and projects',
    ...liveWork.map((w) => `- [${w.name}](${w.url}): ${w.what}`),
    '',
    '## Services',
    ...quickOffers.map((o) => `- [${o.name}](${site.url}/services/#${o.id}): ${o.price}, ${o.duration.toLowerCase()}. ${o.summary} Not included: ${o.notIncluded}`),
    ...offers.map((o) => `- [${o.name}](${site.url}/services/#${o.id}): ${o.price}, ${o.duration.toLowerCase()}. ${o.summary}`),
    '',
    '## Questions and answers',
    ...profile.faq.flatMap((f) => [`### ${f.q}`, f.a, '']),
    '## Pages',
    `- [About](${site.url}/about/)`,
    `- [Services and prices](${site.url}/services/)`,
    `- [Contact / book a call](${site.url}/contact/)`,
    `- [Résumé](${site.url}/resume/)`,
    `- [AI projects](${site.url}/ai-projects/)`,
    `- [Pakana case study](${site.url}/pakana/)`,
    `- [Lumenals case study: a one-person, AI-augmented studio](${site.url}/lumenals/)`,
    '',
    '## Blog',
    ...posts.map((p) => `- [${p.data.title}](${site.url}${p.url})`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
