import Task from "../models/task.model.js";
export class TaskService {
  async createTask(data: { tasks: string }) {
    const task = await Task.create(data);
    return task;
  }

  async getAllTasks() {
    // const allTask = await Task.findAll();
    const allTask = await Task.findAll({
      order: [["CreatedAt", "DESC"]],
    });
    return allTask;
  }

  async getTaskById(id: number) {
    const singleTask = await Task.findByPk(id);
    return singleTask;
  }

  async updateTask(
    id: number,
    data: Partial<{
      tasks: string;
      taskStatus: "PENDING" | "COMPLETE";
      statusCode: number;
    }>,
  ) {
    const task = await Task.findByPk(id);
    if (!task) return "task not found";

    await task.update(data);
    return task;
  }

  async deleteTask(id: number) {
    const task = await Task.findByPk(id);
    if (!task) return "task not found";

    await task.destroy();
    return task;
  }
}

export default new TaskService();
