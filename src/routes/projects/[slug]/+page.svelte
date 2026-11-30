<script lang="ts">
  import { hostOf } from "$lib/projects";

  let { data } = $props();
  const project = $derived(data.project);
</script>

<svelte:head>
  <title>{project.name} | Murod</title>
  <meta name="description" content={project.summary} />
</svelte:head>

<section class="terminal-page">
  <div class="terminal-window">
    <header class="status-bar" aria-label="Site status">
      <span class="status-bar__label">
        <a href="/">murod.me</a> / <a href="/list">list</a> / {project.slug}
      </span>
      <span class="status-bar__role">{project.group}</span>
    </header>

    <div class="terminal-body">
      <div class="prompt-block">
        <p class="prompt-line">$ cat /projects/{project.slug}</p>
        <h1 class="project-title">{project.name}</h1>
        <p class="terminal-copy">{project.summary}</p>
      </div>

      <a
        class="project-shot"
        href={project.url}
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Open {project.name}"
      >
        <img
          src="/projects/{project.slug}.jpg"
          alt="Screenshot of {project.name}"
          width="1280"
          height="800"
        />
      </a>

      <div class="terminal-grid">
        <section class="terminal-panel" aria-labelledby="about-heading">
          <h2 class="terminal-label" id="about-heading">$ cat about</h2>
          {#each project.description as paragraph}
            <p class="project-text">{paragraph}</p>
          {/each}
        </section>

        <section class="terminal-panel" aria-labelledby="meta-heading">
          <h2 class="terminal-label" id="meta-heading">$ cat meta</h2>
          <ul class="meta-list">
            <li>
              <span class="terminal-meta">Live</span>
              <a href={project.url} target="_blank" rel="noreferrer noopener">
                {hostOf(project.url)}
              </a>
            </li>
            {#if project.source}
              <li>
                <span class="terminal-meta">Source</span>
                <a href={project.source} target="_blank" rel="noreferrer noopener">
                  {hostOf(project.source)}
                </a>
              </li>
            {/if}
            <li>
              <span class="terminal-meta">Stack</span>
              <span>{project.stack.join(", ")}</span>
            </li>
          </ul>
        </section>
      </div>

      <footer class="terminal-footer">
        <a class="terminal-meta" href="/list">$ cd ..</a>
        <span class="terminal-meta">2026</span>
      </footer>
    </div>
  </div>
</section>
