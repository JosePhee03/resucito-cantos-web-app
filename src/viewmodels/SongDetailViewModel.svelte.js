export class SongDetailViewModel {
  /** @type {SongRepository} */
  #repository;
  /** @type {Song | null} */
  song = $state(null);
  loading = $state(true);
  error = $state(false);

  /** @param {SongRepository} repository */
  constructor(repository) {
    this.#repository = repository;
  }

  /** @param {string} id */
  async loadSong(id) {
    this.loading = true;
    this.error = false;
    try {
      this.song = await this.#repository.getSongById(id);
    } catch (error) {
      this.error = true;
    } finally {
      this.loading = false;
    }
  }
}
