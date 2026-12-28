/**
 * @callback LocationCallback
 * @param {{
 *   params: Record<string, string> | null,
 *   querystring: string,
 *   pathname: string,
 *   hashpath: string
 * }} location
 * @returns {void}
 */

export class LocationService {
  /** @type {() => void | null} */
  #listener = null;

  getLocation(pattern = "") {
    return {
      params: this.matchRoute(pattern),
      querystring: this.querystring,
      pathname: this.pathname,
      hashpath: this.hashpath,
    };
  }

  get pathname() {
    return window.location.hash.split("?")[0].slice(1);
  }

  get querystring() {
    return window.location.hash.split("?")[1] ?? "";
  }

  get hashpath() {
    return window.location.hash;
  }

  /**
   * @param {string} pattern
   * @returns {Record<string, string> | null}
   */
  matchRoute(pattern) {
    const keys = [];

    const regex = new RegExp(
      "^" +
        pattern.replace(/:([^/]+)/g, (_, key) => {
          keys.push(key);
          return "([^/]+)";
        }) +
        "$",
    );

    const match = this.pathname.match(regex);

    if (!match) return null;

    return Object.fromEntries(
      keys.map((key, index) => [key, match[index + 1]]),
    );
  }

  /**
   * @param {string} pattern
   * @param {LocationCallback} callback
   * @returns {() => void}
   */
  subscribe(pattern, callback) {
    this.#listener = () => {
      callback(this.getLocation(pattern));
    };

    window.addEventListener("hashchange", this.#listener);

    this.#listener();

    return () => this.unsubscribe();
  }

  unsubscribe() {
    window.removeEventListener("hashchange", this.#listener);
    this.#listener = null;
  }
}
