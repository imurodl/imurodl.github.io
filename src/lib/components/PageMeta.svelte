<script lang="ts">
  import { SITE_URL } from "$lib/site";

  type Props = {
    title: string;
    description: string;
    path: string;
    image: string;
    date?: string;
  };
  let { title, description, path, image, date }: Props = $props();
</script>

<svelte:head>
  <title>{title} | Murod</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={SITE_URL + path} />
  <link rel="alternate" type="application/rss+xml" title="Murod Mirzaliev" href="/rss.xml" />
  <meta property="og:site_name" content="murod.me" />
  <meta property="og:type" content={date ? "article" : "website"} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={SITE_URL + path} />
  <meta property="og:image" content={SITE_URL + image} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  {#if date}
    <meta property="article:published_time" content={date} />
  {/if}
</svelte:head>
