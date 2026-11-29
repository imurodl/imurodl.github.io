<script lang="ts">
  import { groups, projects, hostOf } from "$lib/projects";
  import PrivateProjects from "$lib/components/PrivateProjects.svelte";

  const primaryLinks = [
    {
      href: "https://github.com/imurodl",
      label: "GitHub",
      description: "Repositories, experiments, and the way I tend to build.",
    },
    {
      href: "/cv.pdf",
      label: "CV",
      description: "Concise background, focus areas, and contact details.",
    },
    {
      href: "https://www.linkedin.com/in/imurodl/",
      label: "LinkedIn",
      description: "Work history, background, and the formal version of me.",
    },
  ];

  const contactLines = [
    {
      label: "Email",
      value: "dev@murod.me",
      href: "mailto:dev@murod.me",
    },
    {
      label: "Base",
      value: "Seoul, South Korea",
    },
  ];
</script>

<svelte:head>
  <title>Murod | Software Engineer</title>
  <meta
    name="description"
    content="Murod is a software engineer focused on AI products and cloud-native scalable backends. Projects, CV and contact."
  />
</svelte:head>

<section class="terminal-page">
  <div class="terminal-window">
    <header class="status-bar" aria-label="Site status">
      <span class="status-bar__label">murod.me</span>
      <span class="status-bar__role">software engineer</span>
    </header>

    <div class="terminal-body">
      <div class="prompt-block">
        <p class="prompt-line">$ whoami</p>
        <h1 class="terminal-name">Murod Mirzaliev</h1>
        <p class="terminal-role">Software engineer</p>
        <p class="terminal-copy">
          I build software that is fast, durable, and boring in the right
          ways — mostly around <strong>AI products</strong> and
          <strong>cloud-native scalable backends</strong>.
        </p>
      </div>

      <section class="projects" aria-labelledby="projects-heading">
        <h2 class="terminal-label" id="projects-heading">
          $ ls /projects <span class="terminal-count">{projects.length}</span>
        </h2>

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

      <div class="terminal-grid">
        <section class="terminal-panel" aria-labelledby="links-heading">
          <h2 class="terminal-label" id="links-heading">$ ls /links</h2>
          <ul class="link-list">
            {#each primaryLinks as link}
              <li>
                <a
                  class="terminal-link"
                  href={link.href}
                  target={link.href.startsWith("http") || link.href.endsWith(".pdf") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") || link.href.endsWith(".pdf")
                    ? "noreferrer noopener"
                    : undefined}
                >
                  <span class="terminal-link__title">{link.label}</span>
                  <span class="terminal-link__description">
                    {link.description}
                  </span>
                </a>
              </li>
            {/each}
          </ul>
        </section>

        <section class="terminal-panel" aria-labelledby="contact-heading">
          <h2 class="terminal-label" id="contact-heading">$ cat /contact</h2>
          <ul class="meta-list">
            {#each contactLines as item}
              <li>
                <span class="terminal-meta">{item.label}</span>
                {#if item.href}
                  <a href={item.href}>{item.value}</a>
                {:else}
                  <span>{item.value}</span>
                {/if}
              </li>
            {/each}
          </ul>
        </section>
      </div>

      <footer class="terminal-footer">
        <span class="terminal-meta">$ echo "built with sveltekit"</span>
        <span class="terminal-meta">2026</span>
      </footer>
    </div>
  </div>
</section>
