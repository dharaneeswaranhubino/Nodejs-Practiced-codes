import { DataTypes, Model, type Optional } from "sequelize";
import { sequelize } from "../config/sequelize.js";
import { Interface } from "node:readline";
//Interface for full Task attributes
export interface TaskAttributes {
  id: number;
  tasks: string;
  taskStatus: "PENDING" | "COMPLETE";
  statusCode: number;
  createdAt?: Date;
  updatedAt?: Date;
}
//When creating a task, id is optional
interface TaskCreationAttributes extends Optional<
  TaskAttributes,
  "id" | "taskStatus" | "statusCode"
> {}
//Create Model Class
export class Task
  extends Model<TaskAttributes, TaskCreationAttributes>
  implements TaskAttributes
{
  public id!: number;
  public tasks!: string;
  public taskStatus!: "PENDING" | "COMPLETE";
  public statusCode!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Task.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    tasks: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    taskStatus: {
      type: DataTypes.ENUM("PENDING", "COMPLETE"),
      defaultValue: "PENDING",
    },
    statusCode: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  },
  {
    sequelize,
    tableName: "tasks",
    timestamps: true, //enables createdAt & updatedAt
  },
);

export default Task;
