<script>
  import Router from "svelte-spa-router";

  import { routes } from "./routes";
  import { appViewModel as vm } from "./di/container";

  import Header from "./components/Header.svelte";
  import Footer from "./components/Footer.svelte";
</script>

{#if vm.isReady}
  <Header />
  <main>
    <Router {routes} restoreScrollState={true} />
  </main>
  <Footer />
{:else if vm.isLoading}
  <main class="loading">
    <div class="spinner"></div>
    <p>Preparando biblioteca de cantos...</p>
  </main>
{:else if vm.isError}
  <main class="error">
    <h1>No se pudo iniciar la aplicación</h1>
    <p>{vm.error}</p>
    <button onclick={() => location.reload()}> Reintentar </button>
  </main>
{/if}

<style>
  main {
    width: min(94%, 50rem);
    height: 100%;
    display: flex;
    flex-direction: column;
    flex: 1 1 0%;
    margin: 0 auto;
  }
</style>
