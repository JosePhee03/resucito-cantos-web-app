export default class Song {
  constructor({ id, page, title, subtitle, stage, capo, content }) {
    this.id = this.#toString(id);
    this.page = this.#toNumber(page);
    this.title = this.#toString(title);
    this.subtitle = this.#toString(subtitle);
    this.stage = this.#toString(stage);
    this.capo = this.#toNumber(capo);
    this.content = this.#toString(content);
  }

  /**
   * @param {*} data
   */
  #toString(data) {
    return typeof data === "string" ? data : "";
  }

  /**
   * @param {*} data
   */
  #toNumber(data) {
    return typeof data === "number" ? data : 0;
  }
}
