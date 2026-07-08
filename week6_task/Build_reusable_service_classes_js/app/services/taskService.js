const BaseService = require("./baseService");
const PaginationService = require("./paginationService");

class TaskService extends BaseService {
  constructor(db) {
    // this.db = db; //Dependency Injection
    super(db, "NEW_TODOS");
  }

  async getAll(status, page, limit) {
    let { offset } = PaginationService.getPagination(page, limit);
    let where = "";
    let statusVal = [];

    if (status) {
      where = `WHERE TASKSTATUS = ?`;
      statusVal.push(status);
    }

    let query = `SELECT * FROM ${this.tableName} ${where} ORDER BY CREATEDAT DESC LIMIT ? OFFSET ?`;
    const [rows] = await this.db.query(query, [...statusVal, limit, offset]);
    const [countRow] = await this.db.query(
      `SELECT COUNT(*) AS TOTALCOUNT FROM ${this.tableName} ${where}`,
      statusVal,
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

  async addTask(data) {
    const { tasks } = data;
    let InsertQuery = `INSERT INTO ${this.tableName} (TASKS, TASKSTATUS, CREATEDAT) VALUES(?,'PENDING',NOW())`;
    const addedTasks = await this.db.query(InsertQuery, [tasks]);
    return addedTasks;
  }

  async editTask(data, id) {
    const { tasks } = data;
    const UpdateQuery = `UPDATE ${this.tableName} SET TASKS = ? WHERE ID = ?`;
    const updatedTask = await this.db.query(UpdateQuery, [tasks, id]);
    return updatedTask;
  }

  async deleteTask(id) {
    // const deleteQuery = `DELETE FROM ${this.tableName} WHERE ID = ?`;
    // const deleteTask = await this.db.query(deleteQuery,[id]);
    const deleteTask = this.delete(id);
    return deleteTask;
  }

  async updateTaskStatus(id, status) {
    const updateStatusQuery = `UPDATE ${this.tableName} SET TASKsTATUS = ? WHERE ID = ?`;
    const statusUpdatedTask = await this.db.query(updateStatusQuery, [
      status,
      id,
    ]);
    return statusUpdatedTask;
  }
}
module.exports = TaskService;