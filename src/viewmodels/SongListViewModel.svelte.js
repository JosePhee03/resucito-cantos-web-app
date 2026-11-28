export class SongListViewModel {
  /** @type {SongRepository} */
  #repository;
  /** @type {Song[]} */
  songs = $state([]);
  loading = $state(true);
  error = $state(false);

  size = 20;
  page = $state(1);
  total = $state(0);

  /**
   * @param {SongRepository} repository
   */
  constructor(repository) {
    this.#repository = repository;
  }

  async loadSongs(querystring = "") {
    const { page } = this.#parseQueries(querystring);

    this.loading = true;
    this.page = page;
    try {
      if (this.total === 0) {
        this.total = await this.#repository.getSongsCount();
      }
      this.songs = await this.#repository.getSongs(page, this.size);
    } catch (error) {
      this.error = true;
      console.log({ error });
    } finally {
      this.loading = false;
    }
  }

  #parseQueries(querystring = "") {
    const sp = new URLSearchParams(querystring);
    const page = Math.max(1, Number(sp.get("page") || 0));
    return { page };
  }

  isFistPage() {
    return this.page <= 1;
  }

  isLastPage() {
    return this.page * this.size >= this.total;
  }

  async nextPage() {
    if (this.isFistPage()) {
      this.loadSongs(this.page + 1);
    }
  }

  async previousPage() {
    if (this.isLastPage()) {
      this.loadSongs(this.page - 1);
    }
  }
}
