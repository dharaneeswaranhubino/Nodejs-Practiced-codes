import { Task } from "../models/task.model.js";

export class TaskService {
  async createTask(data: { tasks: string }) {
    const task = await Task.create(data);
    return task;
  }

  async getAllTask() {
    const allTask =await Task.findAll({ order: [["CREATEDAT", "DESC"]] });
    return allTask;
  }

  async getTaskById(id: number) {
    const getSingleTask =await Task.findByPk(id);
    return getSingleTask;
  }

  async updateTask(
    id: number,
    data: Partial<{
      tasks: string;
      taskStatus: "PENDING" | "COMPLETE";
      statusCode: number;
    }>,
  ) {
    const task =await Task.findByPk(id);
    if (!task) {
      return "task not found";
    }

    await task.update(data);
    return task;
  }

  async deleteTask(id:number){
    const task = await Task.findByPk(id);
    if(!task){
        return "task Not Found"
    }
    await task.destroy();
    return task;
  }
}

export default new TaskService();
