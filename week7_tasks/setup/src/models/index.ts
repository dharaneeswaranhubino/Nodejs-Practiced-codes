import sequelize from "../config/database";
import Task from "./task.model";

/**
 * Central Model Registry
 * All Sequelize models are registered here
 */

const db = {
  sequelize,
  Task,
};

export default db;