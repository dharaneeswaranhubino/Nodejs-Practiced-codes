const TaskService = require("../services/taskService");
const ResponsiveService = require("../services/responsiveService");
const db = require("../config/db");
const service = new TaskService(db);

exports.getAllTasks = async (req, res, next) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;
    const status = req.query.status || "";
    const task = await service.getAll(status, page, limit);

    if(!task || task.todos.length == 0){
      return ResponsiveService.error(res,`Tasks not found`,400);
    }
    // res.json(task);
    ResponsiveService.success(res,task,"Tasks fetched successfully");
  } catch (err) {
    next(err);
  }
};
//-----------------
exports.getSingleTask = async (req, res, next) => {
  try {
    const id = req.params.id;
    const task = await service.findById(id);
    if(!task){
      return ResponsiveService.error(res,`Task not found for ${id}`,400)
    }
    ResponsiveService.success(res,task,`Tasks fetched successfully for id:${id}`)
  } catch (err) {
    next(err);
  }
};

exports.createTask = async (req, res, next) => {
  try {
    const { tasks } = req.body;
    if(!tasks){
      return ResponsiveService.error(res,`Missing require fields : ${tasks}`,400)
    }
    const [newTask] = await service.addTask(req.body);
    ResponsiveService.success(res,{insertedId:newTask.insertId},"New Task Added");
    
  } catch (err) {
    next(err);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    const [result] = await service.editTask(req.body, req.params.id);
    if(result.affectedRows == 0){
      return ResponsiveService.error(res,`Task Not Found for th given id ${req.params.id}`,404)
    }
    ResponsiveService.success(res,null,`Task updated successfully`)
    console.log("edited");
  } catch (err) {
    next(err);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const [taskId] = await service.deleteTask(req.params.id);
    if(taskId.affectedRows == 0){
      return ResponsiveService.error(res,`Data not found for the given id ${req.params.id}`,404)
    }
    ResponsiveService.success(res,null,`task deleted successfully`);
  } catch (err) {
    next(err);
  }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const status = req.params.status;
    const id = req.params.id;

    const allowedStatus = ["pending","completed","rejected"];
    if(!allowedStatus.includes(status)){
      return ResponsiveService.error(res,`Invalid status value`,400);
    }

    const result = await service.updateTaskStatus(id, status);
    ResponsiveService.success(res,null,`Status Updated`);
  } catch (err) {
    next(err);
  }
};
