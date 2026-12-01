<script>
  import { onMount } from "svelte";
  import { fade } from "svelte/transition";

  import { songRepository } from "../di/container";
  import { SongDetailViewModel } from "../viewmodels";

  const vm = new SongDetailViewModel(songRepository);

  const { params = {} } = $props();

  onMount(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    vm.loadSong(params.id);
  });
</script>

{#if vm.song !== null}
  <section in:fade={{ duration: 200 }}>
    <span>{vm.song.page}</span>
    <h4>{vm.song.title}</h4>
    <b>{vm.song.subtitle}</b>
    <span>Cejilla {vm.song.capo}° traste</span>
    <pre>{vm.song.content}</pre>
  </section>
{:else}
  <section>
    <p>Canto no encontrado</p>
  </section>
{/if}

<style>
</style>
