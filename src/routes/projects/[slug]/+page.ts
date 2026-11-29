import { error } from "@sveltejs/kit";
import { projects } from "$lib/projects";

export const entries = () => projects.map((p) => ({ slug: p.slug }));

export function load({ params }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) error(404, "No such project");
  return { project };
}
