<script>
  import Router from "svelte-spa-router";

  import Header from "./components/Header.svelte";
  import Footer from "./components/Footer.svelte";
  import Loader from "./components/Loader.svelte";

  import { appViewModel as vm } from "./di/container";
  import { routes } from "./routes";
</script>

<Header />

<main>
  {#if vm.isReady}
    <Router {routes} />
  {:else if vm.isLoading}
    <section class="loading">
      <Loader label="Preparando biblioteca de cantos..." />
    </section>
  {:else if vm.isError}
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
    width: min(94%, 50rem);
    height: 100%;
    display: flex;
    flex: 1;
    flex-direction: column;
    margin: 0 auto;
  }

  .loading {
    flex: 1;
    display: grid;
  }
</style>
