import { DataTypes, Model, type Optional } from "sequelize";
import { sequelize } from "../config/database.js";

export interface OrderAttribute {
  id: number;
  userId: number;
  status: string;
  totalAmount: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface OrderCreationAttribute extends Optional<
  OrderAttribute,
  "id"
> {}

export class Orders
  extends Model<OrderAttribute, OrderCreationAttribute>
  implements OrderAttribute
{
  public id!: number;
  public userId!: number;
  public status!: string;
  public totalAmount!: number;
  public createdAt!: Date;
  public updatedAt!: Date;
}

Orders.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    },

    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "pending",
    },

    totalAmount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0,
    },
  },
  {
    sequelize,
    tableName: "orders",
    timestamps: true,
  }
);