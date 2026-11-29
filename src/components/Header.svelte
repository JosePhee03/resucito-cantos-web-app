<script>
  import { link } from "svelte-spa-router";

  import systemSearch from "../assets/icons/system-search.svg";
</script>

<header>
  <a href="/" class="logo" use:link>
    <b>Resucitó</b>
    <span>cantos</span>
  </a>
  <div class="search">
    <button>
      <img src={systemSearch} alt="Buscar canto" />
    </button>
    <input type="search" placeholder="Buscar canto" />
  </div>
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
  }

  .logo {
    font-size: 1.3rem;
    text-decoration: none;
    color: CanvasText;
  }

  .logo > b {
    color: red;
  }

  .search {
    height: 2rem;
    display: flex;
    align-items: center;

    background: transparent;
  }

  .search:focus-within {
    border-color: Highlight;
    box-shadow: 0 0 0 3px color-mix(in srgb, Highlight 20%, transparent);
  }

  .search button {
    display: grid;
    place-items: center;

    padding: 0 0.5rem;
    border: 0;
    background: transparent;
    cursor: pointer;
  }

  .search button img {
    width: 1.25rem;
    height: 1.25rem;
  }

  .search input {
    display: none;
    flex: 1;
    min-width: 0;

    border: 0;
    outline: none;
    background: transparent;

    color: CanvasText;
  }

  .search input:focus {
    outline: none;
    box-shadow: none;
  }

  @media (min-width: 640px) {
    .search {
      border: 1px solid GrayText;
      border-radius: 0.75rem;

      background: Field;
    }

    .search input {
      display: flex;
    }
  }
</style>
