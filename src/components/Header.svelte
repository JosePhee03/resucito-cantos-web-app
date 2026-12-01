<script>
  import { link } from "svelte-spa-router";

  import systemSearch from "../assets/icons/system-search.svg";

  let lastScrollY = 0;
  let hidden = $state(false);

  const isMobileOrTablet = window.matchMedia("(max-width: 1024px)");

  function handleScroll() {
    if (!isMobileOrTablet.matches) return;
    const currentScrollY = window.scrollY;
    const difference = currentScrollY - lastScrollY;

    if (currentScrollY < 50) {
      hidden = false;
    } else if (Math.abs(difference) > 5) {
      hidden = difference > 0;
    }

    lastScrollY = currentScrollY;
  }

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }
</script>

<svelte:window onscroll={handleScroll} />

<header class:hidden>
  <a href="/" class="logo" use:link onclick={scrollToTop}>
    <b>Resucitó</b>
    <span>cantos</span>
  </a>
  <a href="/search" class="search" use:link>
    <span>Buscar canto</span>
    <img src={systemSearch} alt="Buscar canto" />
  </a>
</header>

<style>
  header {
    display: flex;
    position: sticky;
    top: 0;
    z-index: 100;
    transition: transform 250ms ease;
    justify-content: space-between;
    align-items: center;
    width: min(94%, 50rem);
    margin: 0 auto;
    height: 4rem;
    gap: 1rem;
    background-color: Canvas;
  }

  header.hidden {
    transform: translateY(-100%);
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
    display: flex;
    align-items: center;
    gap: 0.5rem;
    text-decoration: none;
    color: GrayText;
    padding: 0 0.5rem;
  }

  .search span {
    display: none;
  }

  .search img {
    width: 1.25rem;
    height: 1.25rem;
  }

  @media (min-width: 640px) {
    .search {
      background-color: Field;
    }

    .search span {
      display: flex;
    }
  }
</style>
