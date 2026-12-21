<script>
  let { menuOpen = $bindable(false), stages = [], categories = [] } = $props();

  /** @type {HTMLDialogElement}*/
  let dialogElement;

  $effect(() => {
    if (!dialogElement) return;

    if (menuOpen && !dialogElement.open) {
      dialogElement.showModal();
    } else if (!menuOpen && dialogElement.open) {
      dialogElement.close();
    }
  });

  function handleClose() {
    menuOpen = false;
  }
</script>

<dialog
  bind:this={dialogElement}
  aria-label="Navegación principal"
  onclose={handleClose}
>
  <nav aria-label="Secciones">
    <section>
      <h2>Indice</h2>
      <ul>
        <li><a href="/">Todos los Cantos</a></li>
      </ul>
    </section>

    <section>
      <h2>Etapa del Camino</h2>
      <ul>
        {#each stages as stage}
          <li><a href={`/stages/${stage.name}`}>{stage.name}</a></li>
        {/each}
      </ul>
    </section>

    <section>
      <h2>Categorias</h2>
      <ul>
        {#each categories as category}
          <li><a href={`/stages/${category.name}`}>{category.name}</a></li>
        {/each}
      </ul>
    </section>
  </nav>
</dialog>

<style>
  dialog {
    position: fixed;
    inset: 0 auto 0 0;
    margin: 0;
    width: min(80%, 300px);
    max-width: none;
    height: 100dvh;
    max-height: none;
    border: none;
    background: Canvas;
    color: CanvasText;
  }

  dialog::backdrop {
    background: rgb(0 0 0 / 50%);
  }

  ul {
    list-style: none;
    padding: 1rem;
  }

  @media (prefers-reduced-motion: reduce) {
    dialog {
      transition: none;
    }
  }
</style>
