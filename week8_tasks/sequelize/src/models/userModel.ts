import { DataTypes, Model, type Optional } from "sequelize";
import { sequelize } from "../config/database.js";

interface UserAttribute {
  id: number;
  name: string;
  email: string;
}

interface CreateUserAttribute extends Optional<UserAttribute, "id"> {}

export class User
  extends Model<UserAttribute, CreateUserAttribute>
  implements UserAttribute
{
  declare id: number;
  declare name: string;
  declare email: string;
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "User",
  },
);
