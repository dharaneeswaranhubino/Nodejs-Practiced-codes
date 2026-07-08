import { DataTypes, Model, type Optional } from "sequelize";
import { sequelize } from "../config/database.js";

interface UserProdAttribute {
  id: number;
  userId: number;
  productId: number;
  quantity: number;
}

interface CreateUserProdAttribute extends Optional<UserProdAttribute, "id"> {}

export class UserProduct
  extends Model<UserProdAttribute, CreateUserProdAttribute>
  implements UserProdAttribute
{
  declare id: number;
  declare userId: number;
  declare productId: number;
  declare quantity: number;
}

UserProduct.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    productId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "UserProduct",
  },
);
