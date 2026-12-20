<script>
  let { menuOpen = $bindable(false) } = $props();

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
    <ul>
      <li><a href="/" onclick={handleClose}>Inicio</a></li>
      <li><a href="/cantos" onclick={handleClose}>Cantos</a></li>
      <li><a href="/categorias" onclick={handleClose}>Categorías</a></li>
      <li><a href="/ajustes" onclick={handleClose}>Ajustes</a></li>
    </ul>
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
