import { error } from "@sveltejs/kit";
import { posts, readPost } from "$lib/server/posts";

export const entries = () => posts.map((p) => ({ slug: p.slug }));

export async function load({ params }) {
  const post = await readPost(params.slug);
  if (!post) error(404, "No such post");
  return post;
}
