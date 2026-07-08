import { DataTypes, Model, type Optional } from "sequelize";
import { sequelize } from "../config/database.js";

interface ProductAttribute {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface CreateProductAttribute extends Optional<ProductAttribute, "id"> {}

export class Product
  extends Model<ProductAttribute, CreateProductAttribute>
  implements ProductAttribute
{
  declare id: number;
  declare name: string;
  declare price: number;
  declare quantity: number;
}

Product.init(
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
    price: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Product",
  },
);
