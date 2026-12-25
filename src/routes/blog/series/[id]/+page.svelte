<script lang="ts">
  import PageMeta from "$lib/components/PageMeta.svelte";
  import PostList from "$lib/components/PostList.svelte";
  import { seriesPath } from "$lib/site";

  let { data } = $props();
</script>

<PageMeta
  title={data.name}
  description={data.description}
  path={seriesPath(data.id)}
  image="/og/blog.png"
/>

<section class="terminal-page terminal-page--top">
  <div class="terminal-window">
    <header class="status-bar" aria-label="Site status">
      <span class="status-bar__label">
        <a href="/">murod.me</a> / <a href="/blog/">blog</a>
      </span>
      <span class="status-bar__role">series</span>
    </header>

    <div class="terminal-body">
      <div class="prompt-block">
        <h1 class="post-title">{data.name}</h1>
        <p class="terminal-copy">{data.description}</p>
      </div>

      <PostList posts={data.parts} />

      <footer class="terminal-footer">
        <a class="terminal-meta" href="/blog/">$ cd ..</a>
        <a class="terminal-meta" href="/rss.xml">rss</a>
      </footer>
    </div>
  </div>
</section>
