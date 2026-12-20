<script>
  import { link } from "svelte-spa-router";

  import systemSearch from "../assets/icons/system-search.svg";

  let { menuOpen = $bindable(false) } = $props();

  let lastScrollY = 0;
  let hidden = $state(false);

  const isMobileOrTablet = window.matchMedia("(max-width: 720px)");

  function handleScroll() {
    if (!isMobileOrTablet.matches) {
      hidden = false;
      return;
    }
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

  function toggleMenu() {
    menuOpen = !menuOpen;
  }
</script>

<svelte:window onscroll={handleScroll} />

<header class:hidden>
  <button aria-label="Abrir menu" onclick={toggleMenu}>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M4 5h16" /><path d="M4 12h16" /><path d="M4 19h16" />
    </svg>
  </button>
  <a href="/#" class="logo" onclick={scrollToTop}>
    <b>Resucitó</b>
    <span>cantos</span>
  </a>
  <div class="actions">
    <button class="search">
      <span>Buscar canto</span>
      <img src={systemSearch} alt="Buscar canto" />
    </button>
  </div>
</header>

<style>
  header {
    grid-area: header;
    display: flex;
    position: sticky;
    top: 0;
    z-index: 100;
    transition: transform 250ms ease;
    align-items: center;
    height: 4rem;
    gap: 1rem;
    background-color: Canvas;
  }

  header.hidden {
    transform: translateY(-100%);
  }

  .logo {
    font-size: 1.3rem;
    text-wrap: nowrap;
    text-decoration: none;
    color: CanvasText;
  }

  .logo > b {
    color: var(--red);
  }

  .actions {
    width: 100%;
    display: flex;
    flex-direction: row-reverse;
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
