<script lang="ts">
  import PageMeta from "$lib/components/PageMeta.svelte";
  import PostList from "$lib/components/PostList.svelte";
  import { BLOG_DESCRIPTION, seriesPath } from "$lib/site";

  let { data } = $props();
</script>

<PageMeta title="Blog" description={BLOG_DESCRIPTION} path="/blog/" image="/og/blog.png" />

<section class="terminal-page terminal-page--top">
  <div class="terminal-window">
    <header class="status-bar" aria-label="Site status">
      <span class="status-bar__label"><a href="/">murod.me</a> / blog</span>
      <span class="status-bar__role">blog</span>
    </header>

    <div class="terminal-body">
      {#if data.series.length}
        <section class="projects" aria-labelledby="series-heading">
          <h2 class="terminal-label" id="series-heading">$ ls /blog/series</h2>
          <ul class="series-list">
            {#each data.series as item}
              <li>
                <a class="project-row__name" href={seriesPath(item.id)}>{item.name}</a>
                <span class="terminal-count">{item.count}</span>
              </li>
            {/each}
          </ul>
        </section>
      {/if}

      <section class="projects" aria-labelledby="blog-heading">
        <h1 class="terminal-label" id="blog-heading">
          $ ls -t /blog <span class="terminal-count">{data.posts.length}</span>
        </h1>

        {#if data.posts.length}
          <PostList posts={data.posts} />
        {:else}
          <p class="project-text">Nothing here yet.</p>
        {/if}
      </section>

      <footer class="terminal-footer">
        <a class="terminal-meta" href="/">$ cd ..</a>
        <a class="terminal-meta" href="/rss.xml">rss</a>
      </footer>
    </div>
  </div>
</section>
