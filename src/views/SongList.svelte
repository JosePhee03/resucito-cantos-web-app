<script>
  import { link, router } from "svelte-spa-router";
  import { songRepository } from "../di/container";
  import { SongListViewModel } from "../viewmodels";

  import goPrevious from "../assets/icons/go-previous.svg";
  import goNext from "../assets/icons/go-next.svg";

  const vm = new SongListViewModel(songRepository);

  let querystring = $derived(router.querystring);

  $effect(() => {
    vm.loadSongs(querystring);
  });
</script>

<section>
  {#each vm.songs as song}
    <article>
      <a href={`/s/${song.id}`} use:link>{song.page}. {song.title}</a>
      <p>{song.subtitle}</p>
    </article>
  {/each}

  <footer>
    <nav class="pagination">
      <a
        href={`/?page=${vm.page - 1}`}
        aria-disabled={vm.isFistPage()}
        class:disabled={vm.isFistPage()}
        use:link
        onclick={(event) => {
          if (vm.isFistPage()) event.preventDefault();
        }}
      >
        <img src={goPrevious} alt="Página anterior" />
      </a>
      <span>{vm.page} / {vm.lastPage()}</span>
      <a
        href={`/?page=${vm.page + 1}`}
        aria-disabled={vm.isLastPage()}
        class:disabled={vm.isLastPage()}
        use:link
        onclick={(event) => {
          if (vm.isLastPage()) event.preventDefault();
        }}
      >
        <img src={goNext} alt="Siguiente página" width="48" height="48" />
      </a>
    </nav>

    <span>{vm.total} cantos</span>
  </footer>
</section>

<style>
  section {
    padding: 1rem 0;
  }

  article > a {
    font-size: 1.2rem;
    font-weight: bold;
  }

  a.disabled {
    opacity: 0.4;
    pointer-events: none;
  }

  footer {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .pagination {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }

  .pagination span {
    text-align: center;
  }

  .pagination img {
    height: 3rem;
    width: 3rem;
  }

  @media (min-width: 640px) {
    footer {
      flex-direction: row-reverse;
      justify-content: space-between;
    }

    .pagination {
      width: auto;
      justify-content: stretch;
    }

    .pagination img {
      height: 2rem;
      width: 2rem;
    }
  }
</style>
