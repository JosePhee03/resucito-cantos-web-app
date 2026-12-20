<script>
  import { onMount } from "svelte";
  import { link } from "svelte-spa-router";
  import { fade } from "svelte/transition";

  import Loader from "../components/Loader.svelte";

  import { songListViewModel as vm } from "../di/container";

  /** @type {HTMLDivElement}*/
  let target;

  onMount(() => {
    vm.init();

    vm.observer.observe(target);

    return () => vm.observer.disconnect();
  });
</script>

<section in:fade={{ duration: 200 }}>
  <h1>Todos los cantos</h1>

  <span class="total">{vm.total} cantos</span>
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

<style>
  .total {
    padding: 0.5rem 0;
    margin-bottom: 0.5rem;
    opacity: 0.8;
  }

  section {
    width: 100%;
    display: flex;
    flex-direction: column;
  }

  article > a {
    font-size: large;
    font-weight: bold;
  }
</style>
