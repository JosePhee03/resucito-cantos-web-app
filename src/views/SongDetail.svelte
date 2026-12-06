<script>
  import { onMount } from "svelte";
  import { link } from "svelte-spa-router";
  import { fade } from "svelte/transition";

  import Loader from "../components/Loader.svelte";

  import { songRepository } from "../di/container";
  import { SongDetailViewModel } from "../viewmodels";
  import { LocationService } from "../services";

  const locationService = new LocationService();
  const vm = new SongDetailViewModel(songRepository, locationService);

  onMount(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    vm.init();
    return () => vm.destroy();
  });
</script>

{#if vm.loading === true}
  <section>
    <Loader label="Cargando canto" />
  </section>
{:else if vm.error === true}
  <section>
    <h4>Ocurrio un error al encontrar el canto</h4>
  </section>
{:else if vm.song !== null}
  <section in:fade={{ duration: 200 }} class="main">
    <nav>
      <div>
        {#if vm.previewId !== null}
          <a href={`/s/${vm.previewId}`} use:link>
            Ir a pág. {vm.song.page - 1}
          </a>
        {/if}
      </div>
      <div>
        {#if vm.nextId !== null}
          <a href={`/s/${vm.nextId}`} use:link>
            Ir a pág. {vm.song.page + 1}
          </a>
        {/if}
      </div>
    </nav>
    <span class="page">Pág. {vm.song.page}</span>
    <h4>{vm.song.title}</h4>
    <span class="subtitle">{vm.song.subtitle}</span>
    <span class="capo">Cejilla {vm.song.capo}° traste</span>
    <pre>{vm.song.content}</pre>
  </section>
{:else}
  <section>
    <p>Canto no encontrado</p>
  </section>
{/if}

<style>
  .main {
    display: flex;
    flex-direction: column;
  }

  nav {
    display: flex;
    justify-content: space-between;
    padding: 0.25rem 0;
  }

  .subtitle {
    font-weight: 500;
  }

  pre {
    padding: 1rem 0;
  }
</style>
