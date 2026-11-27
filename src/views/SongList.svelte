<script>
  import { link, router } from "svelte-spa-router";
  import { songRepository } from "../di/container";
  import { SongListViewModel } from "../viewmodels";

  import goPrevious from "../assets/icons/go-previous.svg";
  import goNext from "../assets/icons/go-next.svg";

  const vm = new SongListViewModel(songRepository);

  let page = $derived(
    Math.max(
      Number(new URLSearchParams(router.querystring).get("page")) || 1,
      1,
    ),
  );

  $effect(() => {
    vm.loadSongs(page);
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
    <span>{vm.total} cantos</span>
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
      <span>{vm.page}</span>
      <a
        href={`/?page=${vm.page + 1}`}
        aria-disabled={vm.isLastPage()}
        class:disabled={vm.isLastPage()}
        use:link
        onclick={(event) => {
          if (vm.isLastPage()) event.preventDefault();
        }}
      >
        <img src={goNext} alt="Siguiente página" />
      </a>
    </nav>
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
    align-items: center;
  }

  .pagination {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-left: auto;
  }

  .pagination > a {
    width: 2rem;
    height: 2rem;
  }
</style>
