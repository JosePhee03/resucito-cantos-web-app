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
    <article>
      <div>
        <span class="page">Pág. {vm.song.page}</span>
        <h2 class="title">{vm.song.title}</h2>
        <span class="subtitle">{vm.song.subtitle}</span>
      </div>
      <span class="capo">
        Cejilla <input type="number" class="accent" value={vm.song.capo} /> ° traste
      </span>
      <pre>{vm.song.content}</pre>
    </article>
  </section>
{:else}
  <section>
    <p>Canto no encontrado</p>
  </section>
{/if}

<style>
  .main {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  article {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  nav {
    height: 3rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: var(--fineline);
  }

  .title {
    text-transform: uppercase;
  }

  .page {
    opacity: 0.8;
  }

  .capo .accent {
    color: var(--red);
    font-weight: bold;
    field-sizing: content;
    min-width: 2ch;
    max-width: 100%;
  }

  .subtitle {
    font-weight: 500;
  }

  pre {
    padding: 1rem 0;
  }
</style>
