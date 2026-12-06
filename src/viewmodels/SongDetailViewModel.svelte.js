export class SongDetailViewModel {
  /** @type {SongRepository} */
  #repository;
  /** @type {LocationService} */
  #location;
  /** @type {Song | null} */
  song = $state(null);
  loading = $state(true);
  error = false;
  /** @type {string | null} */
  previousId = null;
  /** @type {string | null} */
  nextId = null;

  /**
   * @param {SongRepository} repository
   * @param {LocationService} location
   */
  constructor(repository, location) {
    this.#repository = repository;
    this.#location = location;
  }

  init() {
    this.#location.subscribe("/s/:id", ({ params }) => {
      this.loadSong(params?.id ?? "");
    });
  }

  destroy() {
    this.#location.unsubscribe();
  }

  /** @param {string} id */
  async loadSong(id) {
    this.loading = true;
    this.error = false;
    try {
      const song = await this.#repository.getSongById(id);
      const { previousId, nextId } =
        await this.#repository.getSongNavigation(id);
      this.song = song;
      this.previewId = previousId;
      this.nextId = nextId;
    } catch (error) {
      this.error = true;
    } finally {
      this.loading = false;
    }
  }
}
