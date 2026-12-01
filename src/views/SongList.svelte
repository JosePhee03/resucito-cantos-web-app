<script>
  import { onMount } from "svelte";
  import { link } from "svelte-spa-router";
  import { fade } from "svelte/transition";

  import Loader from "../components/Loader.svelte";

  import { songListViewModel as vm } from "../di/container";

  /** @type {HTMLDivElement}*/
  let target;

  onMount(() => {
    vm.loadSongs();

    vm.observer.observe(target);

    return () => vm.observer.disconnect();
  });
</script>

<section in:fade={{ duration: 200 }}>
  {#each vm.songs as song (song.id)}
    <article>
      <a href={`/s/${song.id}`} use:link>{song.page}. {song.title}</a>
      <p>{song.subtitle}</p>
    </article>
  {/each}

  <div bind:this={target}></div>

  {#if vm.loading}
    <Loader />
  {/if}
</section>
<footer>
  <span>{vm.songs.length} / {vm.total} cantos</span>
</footer>

<style>
  section {
    flex: 1;
  }

  article > a {
    font-size: 1.2rem;
    font-weight: bold;
  }

  footer {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  @media (min-width: 640px) {
    footer {
      flex-direction: row-reverse;
      justify-content: space-between;
    }
  }
</style>
