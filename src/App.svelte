<script>
  import Router from "svelte-spa-router";

  import { routes } from "./routes";

  import Header from "./components/Header.svelte";
  import Footer from "./components/Footer.svelte";
  import Loader from "./components/Loader.svelte";
  import Sidebar from "./components/Sidebar.svelte";

  import { appViewModel as vm } from "./di/container";

  let menuOpen = $state(false);
</script>

<Header bind:menuOpen />

<Sidebar bind:menuOpen categories={vm.categories} stages={vm.stages} />

<main>
  {#if vm.isReady}
    <Router {routes} />
  {:else if vm.isLoading}
    <section class="loading">
      <Loader label="Preparando biblioteca de cantos..." />
    </section>
  {:else}
    <section class="error">
      <h4>No se pudo iniciar la aplicación</h4>
      <p>{vm.error}</p>
      <button onclick={() => location.reload()}> Reintentar </button>
    </section>
  {/if}
</main>
<Footer />

<style>
  main {
    grid-area: main;
    display: flex;
    gap: 1rem;
  }

  .loading {
    flex: 1;
    display: grid;
  }
</style>
