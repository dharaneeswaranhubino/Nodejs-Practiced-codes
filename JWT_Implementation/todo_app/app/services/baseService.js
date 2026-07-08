class BaseService {
  constructor(db, tableName) {
    this.db = db;
    this.tableName = tableName;
  }

  async findAll() {
    const [rows] = await this.db.query(`SELECT * FROM ${this.tableName}`);
    return rows;
  }
  async findById(id) {
    const [rows] = await this.db.query(
      `SELECT * FROM ${this.tableName} WHERE ID = ?`,
      [id],
    );
    return rows[0] || null;
  }

  async delete(id) {
    return this.db.query(`DELETE FROM ${this.tableName} WHERE ID = ?`, [id]);
  }
}
module.exports = BaseService;