export const SITE_URL = "https://murod.me";
export const BLOG_TITLE = "Murod Mirzaliev";
export const BLOG_DESCRIPTION =
  "Notes on voice AI, coding agents, debugging and building software in Seoul.";

export const postPath = (slug: string) => `/blog/${slug}/`;

export const seriesPath = (id: string) => `/blog/series/${id}/`;

export const day = (date: string) => date.slice(0, 10);
