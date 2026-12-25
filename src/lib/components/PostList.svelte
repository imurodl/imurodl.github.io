<script lang="ts">
  import type { PostMeta } from "$lib/server/posts";
  import { day, postPath } from "$lib/site";

  let { posts }: { posts: PostMeta[] } = $props();
</script>

<ul class="project-list">
  {#each posts as post}
    <li class="post-row">
      <time datetime={post.date}>{day(post.date)}</time>
      <a class="project-row__name" href={postPath(post.slug)}>{post.title}</a>
      <span class="post-row__topic">{post.topic}</span>
    </li>
  {/each}
</ul>
