import sqlite3InitModule from "@sqlite.org/sqlite-wasm";

export default class DatabaseConnection {
  /** @type {DatabaseConnection | undefined} */
  static #instance;

  /** @type {import('@sqlite.org/sqlite-wasm').Sqlite3Static | undefined} */
  #sqlite3;

  /** @type {import('@sqlite.org/sqlite-wasm').Database | undefined} */
  #db;

  /** @type {Promise<void> | undefined} */
  #initialization;

  constructor() {
    if (DatabaseConnection.#instance) {
      throw new Error("Use DatabaseConnection.getInstance()");
    }

    DatabaseConnection.#instance = this;
  }

  static getInstance() {
    return DatabaseConnection.#instance ?? new DatabaseConnection();
  }

  async initialize() {
    if (this.#db) return;

    this.#initialization ??= this.#initializeDatabase().catch((error) => {
      this.#initialization = undefined;
      throw error;
    });

    return this.#initialization;
  }

  async #initializeDatabase() {
    this.#sqlite3 = await sqlite3InitModule();

    const response = await fetch("/db/es_2019.sqlite");

    if (!response.ok) {
      throw new Error("No se pudo descargar la base de datos");
    }

    const bytes = new Uint8Array(await response.arrayBuffer());

    this.#db = new this.#sqlite3.oo1.DB();

    try {
      const pointer = this.#sqlite3.wasm.allocFromTypedArray(bytes);

      const flags =
        this.#sqlite3.capi.SQLITE_DESERIALIZE_FREEONCLOSE |
        this.#sqlite3.capi.SQLITE_DESERIALIZE_READONLY;

      const result = this.#sqlite3.capi.sqlite3_deserialize(
        this.#db.pointer,
        "main",
        pointer,
        bytes.length,
        bytes.length,
        flags,
      );

      this.#db.checkRc(result);
    } catch (error) {
      this.#db.close();
      this.#db = undefined;
      throw error;
    }
  }

  /**
   * @param {string} sql
   * @param {any[]} [params=[]]  
   */
  query(sql, params = []) {
    if (!this.#db) {
      throw new Error("Database not initialized");
    }

    const rows = [];

    this.#db.exec({
      sql,
      bind: params,
      rowMode: "object",
      resultRows: rows,
    });

    return rows;
  }

  close() {
    this.#db?.close();

    this.#db = undefined;
    this.#initialization = undefined;
    this.#sqlite3 = undefined;
  }
}
