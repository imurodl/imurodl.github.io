import { error } from "@sveltejs/kit";
import { readSeries } from "$lib/server/posts";
import { series } from "$lib/series";

export const entries = () => series.filter((s) => readSeries(s.id)).map(({ id }) => ({ id }));

export function load({ params }) {
  const found = readSeries(params.id);
  if (!found) error(404, "No such series");
  return found;
}
