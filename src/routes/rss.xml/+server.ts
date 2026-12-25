import { posts, readPost } from "$lib/server/posts";
import { BLOG_DESCRIPTION, BLOG_TITLE, SITE_URL, postPath } from "$lib/site";

export const prerender = true;

const FEED_SIZE = 20;

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const cdata = (s: string) => `<![CDATA[${s.replace(/]]>/g, "]]]]><![CDATA[>")}]]>`;

export async function GET() {
  const items = await Promise.all(
    posts.slice(0, FEED_SIZE).map(async (post) => {
      const url = SITE_URL + postPath(post.slug);
      const { html } = (await readPost(post.slug))!;
      const absolute = html.replace(/(href|src)="\//g, `$1="${SITE_URL}/`);
      return `    <item>
      <title>${escape(post.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${escape(post.description)}</description>
      <content:encoded>${cdata(absolute)}</content:encoded>
    </item>`;
    }),
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>${BLOG_TITLE}</title>
    <link>${SITE_URL}/blog/</link>
    <description>${BLOG_DESCRIPTION}</description>
    <language>en</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
${items.join("\n")}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "content-type": "application/rss+xml" } });
}
