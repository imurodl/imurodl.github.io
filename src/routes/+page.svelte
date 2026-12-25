<script lang="ts">
  import { BLOG_DESCRIPTION } from "$lib/site";

  let { data } = $props();

  const blogLink = {
    href: "/blog/",
    label: "Blog",
    description: BLOG_DESCRIPTION,
  };

  const links = [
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

  const primaryLinks = $derived(data.hasPosts ? [blogLink, ...links] : links);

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
    content="Murod is a software engineer focused on AI products and cloud-native scalable backends."
  />
  <link rel="alternate" type="application/rss+xml" title="Murod Mirzaliev" href="/rss.xml" />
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
