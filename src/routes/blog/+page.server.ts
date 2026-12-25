import { posts, readSeries } from "$lib/server/posts";
import { series } from "$lib/series";

export const load = () => ({
  posts,
  series: series
    .map((s) => readSeries(s.id))
    .filter((s) => s !== undefined && s.parts.length > 1)
    .map((s) => ({ id: s!.id, name: s!.name, count: s!.parts.length })),
});
