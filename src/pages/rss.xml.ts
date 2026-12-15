import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

const escape = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

export async function GET(context: APIContext) {
  const site = context.site ?? new URL('https://ezine.vaultless.dev');
  const stories = (await getCollection('stories')).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );

  const items = stories
    .map((story) => {
      const url = new URL(`/stories/${story.id}/`, site).toString();
      return `    <item>
      <title>${escape(story.data.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <description>${escape(story.data.dek)}</description>
      <pubDate>${story.data.date.toUTCString()}</pubDate>
    </item>`;
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Byte-Scized Tech</title>
    <link>${site.toString()}</link>
    <description>Byte-Scized Tech, a student magazine on technology from the Liberal Arts and Science Academy.</description>
    <language>en-us</language>
${items}
  </channel>
</rss>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
