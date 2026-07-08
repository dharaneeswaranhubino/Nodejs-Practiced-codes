import { Pool } from "mysql2/promise";
import { ResultSetHeader } from "mysql2";

class BaseService {
  protected db: Pool;
  protected tableName: string;

  constructor(db: Pool, tableName: string) {
    this.db = db;
    this.tableName = tableName;
  }

  async findAll() {
    const [rows] = await this.db.query(
      `SELECT * FROM ${this.tableName}`
    );
    return rows;
  }

  async findById(id: number) {
    const [rows]: any = await this.db.query(
      `SELECT * FROM ${this.tableName} WHERE ID = ?`,
      [id]
    );
    return rows[0] || null;
  }

  // async delete(id: number) {
  //   return this.db.query(
  //     `DELETE FROM ${this.tableName} WHERE ID = ?`,
  //     [id]
  //   );
  // }

  async delete(id: number) {
    return this.db.query<ResultSetHeader>(
      `DELETE FROM ${this.tableName} WHERE ID = ?`,
      [id]
    );
  }
}

export default BaseService;