export class SongListViewModel {
  /** @type {SongRepository} */
  #repository;
  /** @type {LocationService} */
  #location;
  /** @type {Song[]} */
  songs = $state([]);
  loading = $state(true);
  error = $state(false);

  size = 20;
  page = $state(1);
  total = $state(0);

  /**
   * @param {SongRepository} repository
   * @param {LocationService} location
   */
  constructor(repository, location) {
    this.#repository = repository;
    this.#location = location;
  }

  async loadSongs() {
    if (this.songs.length !== 0) return;
    this.loading = true;
    this.page = 1;
    try {
      const { songs, total } = await this.#repository.getSongs({
        page: this.page,
        size: this.size,
      });

      this.songs = songs;
      this.total = total;
    } catch (error) {
      this.error = true;
      console.log({ error });
    } finally {
      this.loading = false;
    }
  }

  async loadNextPage() {
    if (this.loading || this.isLastPage()) return;

    this.loading = true;
    this.page = this.page + 1;
    try {
      const { songs, total } = await this.#repository.getSongs({
        page: this.page,
        size: this.size,
      });

      this.songs = [...this.songs, ...songs];
      this.total = total;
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

  lastPage() {
    return Math.ceil(this.total / this.size);
  }

  isLastPage() {
    return this.page === this.lastPage();
  }

  get observer() {
    return new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          this.loadNextPage();
        }
      },
      {
        root: null,
        rootMargin: "64px",
        threshold: 0,
      },
    );
  }
}
