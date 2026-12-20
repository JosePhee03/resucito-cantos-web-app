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

  /** @type {string[]} */
  #stages = [];
  /** @type {string[]} */
  #categories = [];

  /**
   * @param {SongRepository} repository
   * @param {LocationService} location
   */
  constructor(repository, location) {
    this.#repository = repository;
    this.#location = location;
  }

  async init() {
    this.error = false;
    try {
      await this.#loadSongs();
      await this.#loadStagesAndCagories();
    } catch (error) {
      this.error = true;
      console.log(error);
    } finally {
      this.loading = false;
    }
  }

  async #loadSongs() {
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
      throw error;
    }
  }

  async #loadStagesAndCagories() {
    if (this.#stages.length !== 0 && this.#categories.length !== 0) return;
    this.loading = true;
    try {
      const stages = await this.#repository.getStages();
      const categories = await this.#repository.getCategories();
      this.#stages = stages;
      this.#categories = categories;
    } catch (error) {
      throw error;
    }
  }

  async #loadNextPage() {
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

  lastPage() {
    return Math.ceil(this.total / this.size);
  }

  isLastPage() {
    return this.page === this.lastPage();
  }

  get stages() {
    return [...this.#stages];
  }

  get categories() {
    return [...this.#categories];
  }

  get observer() {
    return new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          this.#loadNextPage();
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
