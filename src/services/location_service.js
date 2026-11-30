/**
 * @callback LocationCallback
 * @param {string} querystring
 * @returns {void}
 */

export default class LocationService {
  /** @type {LocationCallback | null} */
  #listener = null;

  #handleHashChange = () => {
    this.#listener?.(this.querystring);
  };

  get querystring() {
    return window.location.hash.split("?")[1] ?? "";
  }

  /**
   * @param {LocationCallback} callback
   * @returns {() => void}
   */
  subscribe(callback) {
    this.#listener = callback;

    window.addEventListener("hashchange", this.#handleHashChange);

    callback(this.querystring);

    return () => this.unsubscribe();
  }

  unsubscribe() {
    window.removeEventListener("hashchange", this.#handleHashChange);
    this.#listener = null;
  }
}
