import { posts } from "$lib/server/posts";

export const load = () => ({ hasPosts: posts.length > 0 });
