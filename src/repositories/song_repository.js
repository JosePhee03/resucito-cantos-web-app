import Song from "../models/song";

export default class SongRepository {
  /** @type {Database}*/
  #db;

  #columns = ["title", "page"];
  #directions = ["DESC", "ASC"];

  /** @type {string[]} */
  #stages = [];
  /** @type {string[]} */
  #categories = [];

  /** @param {Database} database */
  constructor(database) {
    this.#db = database;
  }

  async getStages() {
    if (this.#stages.length === 0) {
      const stages = this.#db.query("SELECT name FROM stages");
      this.#stages = stages;
    }
    return this.#stages;
  }

  async getCategories() {
    if (this.#categories.length === 0) {
      const categories = this.#db.query("SELECT name FROM categories");
      this.#stages = categories;
    }
    return this.#categories;
  }

  async getSongs({
    page = 1,
    size = 20,
    stage = "",
    orderBy = "title",
    direction = "ASC",
  }) {
    const offset = (page - 1) * size;

    const orderColumn = this.#columns.includes(orderBy) ? orderBy : "title";
    const orderDirection = this.#directions.includes(direction)
      ? direction
      : "ASC";

    const songRows = this.#db.query(
      `SELECT songs.*, stages.name AS stage
      FROM songs
      JOIN stages ON stages.id = songs.id_stage
      WHERE (? = '' OR stages.name LIKE ?)
      ORDER BY ${orderColumn} ${orderDirection}
      LIMIT ? OFFSET ?`,
      [stage, stage, size, offset],
    );

    const [countRow] = this.#db.query(
      `SELECT COUNT(*) AS total
      FROM songs
      JOIN stages ON stages.id = songs.id_stage
      WHERE (? = '' OR stages.name = ?)`,
      [stage, stage],
    );

    console.log("getSongs", { songRows });
    console.log("total", { total: countRow.total });

    const songs = songRows.map((row) => new Song(row));
    const total = countRow.total ?? 0;

    return {
      songs,
      total,
    };
  }

  /**
   * @param {string} id
   */
  async getSongById(id) {
    const [row] = this.#db.query(
      `SELECT
        songs.*,
        stages.name AS stage
      FROM songs
      JOIN stages
        ON stages.id = songs.id_stage 
      WHERE songs.id = ?`,
      [id],
    );

    console.log({ row });

    if (row == null) {
      return null;
    }

    return new Song(row);
  }

  /**
   * @param {string} id
   */
  async getSongNavigation(id) {
    const [row] = this.#db.query(
      `SELECT
      (
        SELECT id
        FROM songs
        WHERE page < (SELECT page FROM songs WHERE id = ?)
        ORDER BY page DESC
        LIMIT 1
      ) AS previous_id,

      (
        SELECT id
        FROM songs
        WHERE page > (SELECT page FROM songs WHERE id = ?)
        ORDER BY page ASC
        LIMIT 1
      ) AS next_id`,
      [id, id],
    );

    return {
      previousId: row?.previous_id ?? null,
      nextId: row?.next_id ?? null,
    };
  }
}
