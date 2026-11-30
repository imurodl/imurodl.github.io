<script lang="ts">
  import { groups, projects, hostOf } from "$lib/projects";
  import PrivateProjects from "$lib/components/PrivateProjects.svelte";
</script>

<svelte:head>
  <title>Projects | Murod</title>
  <meta
    name="description"
    content="Projects by Murod: study tools, products and open-source developer tools."
  />
</svelte:head>

<section class="terminal-page">
  <div class="terminal-window">
    <header class="status-bar" aria-label="Site status">
      <span class="status-bar__label">
        <a href="/">murod.me</a> / list
      </span>
      <span class="status-bar__role">projects</span>
    </header>

    <div class="terminal-body">
      <section class="projects" aria-labelledby="projects-heading">
        <h1 class="terminal-label" id="projects-heading">
          $ ls /projects <span class="terminal-count">{projects.length}</span>
        </h1>

        {#each groups as group}
          <div class="project-group">
            <p class="project-group__head">
              <span class="project-group__name">{group.label}/</span>
              <span class="project-group__note">{group.note}</span>
            </p>
            <ul class="project-list">
              {#each projects.filter((p) => p.group === group.id) as project}
                <li class="project-row">
                  <a class="project-row__name" href="/projects/{project.slug}">
                    {project.name}
                  </a>
                  <span class="project-row__summary">{project.summary}</span>
                  <a
                    class="project-row__host"
                    href={project.url}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    {hostOf(project.url)}
                  </a>
                </li>
              {/each}
            </ul>
          </div>
        {/each}
      </section>

      <PrivateProjects />

      <footer class="terminal-footer">
        <a class="terminal-meta" href="/">$ cd ..</a>
        <span class="terminal-meta">2026</span>
      </footer>
    </div>
  </div>
</section>
