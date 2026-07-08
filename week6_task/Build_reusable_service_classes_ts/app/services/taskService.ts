import { Pool } from "mysql2/promise";
import BaseService from "./baseService";
import PaginationService from "./paginationService";
import { RowDataPacket, ResultSetHeader } from "mysql2";

class TaskService extends BaseService {
  constructor(db: Pool) {
    super(db, "NEW_TODOS");
  }

  async getAll(status: string, page: number, limit: number) {
    const { offset } = PaginationService.getPagination(page, limit);

    let where = "";
    const statusVal: string[] = [];

    if (status) {
      where = `WHERE TASKSTATUS = ?`;
      statusVal.push(status);
    }

    const query = `
      SELECT * FROM ${this.tableName}
      ${where}
      ORDER BY CREATEDAT DESC
      LIMIT ? OFFSET ?
    `;

    const [rows] = await this.db.query<RowDataPacket[]>(query, [
      ...statusVal,
      limit,
      offset,
    ]);

    const [countRow]: any = await this.db.query(
      `SELECT COUNT(*) AS TOTALCOUNT FROM ${this.tableName} ${where}`,
      statusVal
    );

    const totalCount = countRow[0].TOTALCOUNT;
    const totalPages = Math.ceil(totalCount / limit);

    return {
      todos: rows,
      totalPages,
      currentPage: page,
      totalCount,
    };
  }

  async addTask(tasks: string) {
    const insertQuery = `
      INSERT INTO ${this.tableName}
      (TASKS, TASKSTATUS, CREATEDAT)
      VALUES (?, 'PENDING', NOW())
    `;

    return this.db.query<ResultSetHeader>(insertQuery, [tasks]);
  }

  async editTask(tasks: string, id: number) {
    const updateQuery = `
      UPDATE ${this.tableName}
      SET TASKS = ?
      WHERE ID = ?
    `;

    return this.db.query<ResultSetHeader>(updateQuery, [tasks, id]);
  }

  async deleteTask(id: number) {
  return this.delete(id);
}

  async updateTaskStatus(id: number, status: string) {
    const query = `
      UPDATE ${this.tableName}
      SET TASKSTATUS = ?
      WHERE ID = ?
    `;

    return this.db.query<ResultSetHeader>(query, [status, id]);
  }
}

export default TaskService;