import { DataTypes, Model, type Optional } from "sequelize";
import { sequelize } from "../config/database.js";

export interface TaskAttributes{
    id:number;
    tasks:string;
    taskStatus:"PENDING" | "COMPLETE";
    statusCode:number;
    createdAt?:Date;
    updatedAt?:Date;
}

interface TaskCreationAttributes extends Optional<
    TaskAttributes,
    "id" | "taskStatus" | "statusCode"
>{}

export class Task extends Model<TaskAttributes, TaskCreationAttributes> implements TaskAttributes{
    public id!:number;
    public tasks!:string;
    public taskStatus!:"PENDING" | "COMPLETE";
    public statusCode!:number;
    public readonly createdAt!:Date;
    public readonly updatedAt!:Date;
}

Task.init(
    {
        id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true,
            allowNull:false,
        },
        tasks:{
            type:DataTypes.STRING,
            allowNull:false,
        },
        taskStatus:{
            type:DataTypes.ENUM("PENDING","COMPLETE"),
            defaultValue:"PENDING",
            allowNull:false,
        },
        statusCode:{
            type:DataTypes.INTEGER,
            defaultValue:0,
            allowNull:false,
        },
    },
    {
        sequelize,
        tableName:"migration_tasks",
        timestamps:true,
    }
)
