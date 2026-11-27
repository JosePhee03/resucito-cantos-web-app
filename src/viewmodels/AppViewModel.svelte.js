export class AppViewModel {
  status = $state("loading");
  error = $state(null);

  /**
   * @param {Database} database
   */
  constructor(database) {
    this.database = database;
    this.initialize();
  }

  get isReady() {
    return this.status === "ready";
  }

  get isLoading() {
    return this.status === "loading";
  }

  get isError() {
    return this.status === "error";
  }

  async initialize() {
    this.status = "loading";
    this.error = null;

    try {
      await this.database.initialize();
      this.status = "ready";
    } catch (error) {
      this.error = error.message;
      this.status = "error";
    }
  }
}
