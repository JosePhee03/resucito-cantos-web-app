<script>
  import { link } from "svelte-spa-router";

  import listAdd from "../assets/icons/list-add.svg";
</script>

<header>
  <a href="/" class="logo" use:link>
    <b>Resucitó</b>
    <span>cantos</span>
  </a>
  <a href="/create" class="add-song" use:link>
    <button>
      <img src={listAdd} alt="Agregar" />
      <span>Crear canto</span>
    </button>
  </a>
</header>

<style>
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: min(94%, 50rem);
    margin: 0 auto;
    height: 4rem;
    gap: 1rem;
    border-bottom: 2px solid GrayText;
  }

  .logo {
    font-size: 1.3rem;
    text-decoration: none;
    color: CanvasText;
  }

  .logo > b {
    color: red;
  }

  .add-song {
    text-decoration: none;
  }

  .add-song > button {
    display: flex;
    align-items: center;
    gap: 0.2rem;
    color: CanvasText;
  }

  .add-song > button > img {
    width: 1.8rem;
    height: 1.8rem;
  }

  @media (min-width: 640px) {
    header {
      height: 4.5rem;
    }
  }
</style>
