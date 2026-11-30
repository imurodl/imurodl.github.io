<script lang="ts">
  import { onMount } from "svelte";
  import { GATE_URL } from "$lib/gate";

  type PrivateProject = { name: string; url: string; summary?: string };

  let items = $state<PrivateProject[] | null>(null);
  let signedIn = $state(false);

  const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  onMount(async () => {
    try {
      const res = await fetch(`${GATE_URL}/api/projects`, { credentials: "include" });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.projects)) {
        items = data.projects;
        signedIn = true;
      }
    } catch {
      // gate unreachable: stay signed out
    }
  });
</script>

{#if signedIn && items}
  <section class="projects" aria-labelledby="private-heading">
    <h2 class="terminal-label" id="private-heading">
      $ sudo ls /private <span class="terminal-count">{items.length}</span>
    </h2>
    <ul class="project-list">
      {#each items as item}
        <li class="project-row">
          <a class="project-row__name" href={item.url}>{item.name}</a>
          <span class="project-row__summary">{item.summary ?? ""}</span>
          <a class="project-row__host" href={item.url}>{host(item.url)}</a>
        </li>
      {/each}
    </ul>
    <p class="private-session">
      <a href="{GATE_URL}/logout">sign out</a>
    </p>
  </section>
{:else}
  <p class="private-session">
    <a href="{GATE_URL}/?next=https://murod.me/list">$ sudo -i</a>
  </p>
{/if}
