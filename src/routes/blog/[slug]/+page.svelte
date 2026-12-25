<script lang="ts">
  import PageMeta from "$lib/components/PageMeta.svelte";
  import { day, postPath } from "$lib/site";

  let { data } = $props();
  const post = $derived(data.meta);
</script>

<PageMeta
  title={post.title}
  description={post.description}
  path={postPath(post.slug)}
  image="/og/{post.slug}.png"
  date={post.date}
/>

<section class="terminal-page terminal-page--top">
  <article class="terminal-window">
    <header class="status-bar" aria-label="Site status">
      <span class="status-bar__label">
        <a href="/">murod.me</a> / <a href="/blog/">blog</a>
      </span>
      <span class="status-bar__role">{post.topic}</span>
    </header>

    <div class="terminal-body">
      <div class="prompt-block">
        <h1 class="post-title">{post.title}</h1>
        <time class="terminal-meta" datetime={post.date}>{day(post.date)}</time>
      </div>

      <div class="prose">{@html data.html}</div>

      <footer class="terminal-footer">
        <nav class="post-nav" aria-label="More posts">
          {#if data.older}
            <a href={postPath(data.older.slug)}>
              <span class="terminal-meta">older</span>
              {data.older.title}
            </a>
          {/if}
          {#if data.newer}
            <a href={postPath(data.newer.slug)}>
              <span class="terminal-meta">newer</span>
              {data.newer.title}
            </a>
          {/if}
        </nav>
        <a class="terminal-meta" href="/blog/">$ cd ..</a>
      </footer>
    </div>
  </article>
</section>
