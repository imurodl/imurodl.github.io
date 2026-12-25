import { error } from "@sveltejs/kit";
import { renderCard } from "$lib/server/og";
import { posts } from "$lib/server/posts";
import { BLOG_DESCRIPTION } from "$lib/site";

export const prerender = true;

export const entries = () => ["blog", ...posts.map((p) => p.slug)].map((slug) => ({ slug }));

export function GET({ params }) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post && params.slug !== "blog") error(404, "No such post");

  const png = post ? renderCard(post.title, `/blog/${post.slug}`) : renderCard(BLOG_DESCRIPTION, "/blog");
  return new Response(new Uint8Array(png), { headers: { "content-type": "image/png" } });
}
