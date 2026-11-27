import Song from "../models/song";

export default class SongRepository {
  /** @type {Database}*/
  #db;
  /**
   * @param {Database} database
   */
  constructor(database) {
    this.#db = database;
  }

  /**
   * @param {number} page
   * @param {number} size
   */
  async getSongs(page, size) {
    const offset = (page - 1) * size;

    const rows = this.#db.query(
      `SELECT *
      FROM songs
      ORDER BY title
      LIMIT ? OFFSET ?`,
      [size, offset],
    );
    console.log("getSongs", { rows });

    return rows.map((row) => new Song(row));
  }

  /**
   * @param {string} id
   */
  async getSongById(id) {
    const [row] = this.#db.query(
      `SELECT *
      FROM songs
      WHERE id = ?`,
      [id],
    );

    console.log("Song by id:", { row });

    if (row == null) {
      throw new Error("No se encontro el canto.");
    }

    return new Song(row);
  }

  async getSongsCount() {
    const [{ total }] = this.#db.query("SELECT COUNT(*) AS total FROM songs");
    console.log("total", { total });
    return typeof total === "number" ? total : 0;
  }
}
