import adapter from "@sveltejs/adapter-static";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";

/** @type {import('@sveltejs/kit').Config} */
const config = {
  // Consult https://svelte.dev/docs/kit/integrations
  // for more information about preprocessors
  preprocess: vitePreprocess(),

  kit: {
    // Configure for GitHub Pages static deployment
    adapter: adapter({
      pages: "build",
      assets: "build",
      fallback: undefined,
      precompress: false,
      strict: true,
    }),
    prerender: {
      handleUnseenRoutes: ({ routes, message }) => {
        // Unseen only while there are no published posts.
        if (routes.some((route) => route !== "/blog/[slug]")) throw new Error(message);
      },
    },
  },
};

export default config;
