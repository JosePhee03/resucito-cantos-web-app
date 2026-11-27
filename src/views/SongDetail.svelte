<script>
  import { songRepository } from "../di/container";
  import { SongDetailViewModel } from "../viewmodels";

  const vm = new SongDetailViewModel(songRepository);

  const { params = {} } = $props();

  $effect(() => {
    vm.loadSong(params.id);
  });
</script>

{#if vm.song !== null}
  <section>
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
