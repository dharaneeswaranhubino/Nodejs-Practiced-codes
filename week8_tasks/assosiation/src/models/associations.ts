import { User } from "./User.model.js";
import { Profile } from "./profile.model.js";
import { Products } from "./product.model.js";
import { Orders } from "./order.model.js";
import { OrderItems } from "./orderItems.model.js";
export const setupAssociations = () => {
  // One-to-One
  User.hasOne(Profile, { foreignKey: "userId", as: "profile", onDelete:"CASCADE" });
  Profile.belongsTo(User, { foreignKey: "userId", as: "user" });

  // One-to-Many
  User.hasMany(Products, { foreignKey: "userId", as: "products", onDelete:"CASCADE" });
  Products.belongsTo(User, { foreignKey: "userId", as: "user" });

  User.hasMany(Orders, { foreignKey: "userId", as: "orders", onDelete:"CASCADE" });
  Orders.belongsTo(User, { foreignKey: "userId", as: "user" });

  Orders.hasMany(OrderItems, { foreignKey: "orderId", as: "orderItems" });
  OrderItems.belongsTo(Orders, { foreignKey: "orderId", as: "order" });

  Products.hasMany(OrderItems, { foreignKey: "productId", as: "orderItems" });
  OrderItems.belongsTo(Products, { foreignKey: "productId", as: "product" });

  // Many-to-Many (important)
  Orders.belongsToMany(Products, {
    through: OrderItems,
    foreignKey: "orderId",
    otherKey: "productId",
    as: "products",
  });
 
  Products.belongsToMany(Orders, {
    through: OrderItems,
    foreignKey: "productId",
    otherKey: "orderId",
    as: "orders",
  });

  // SELECT
  // orders.id AS orderId,
  // products.id AS productId,
  // products.productName,
  // orderItems.quantity
  // FROM orderItems
  // JOIN orders ON orders.id = orderItems.orderId
  // JOIN products ON products.id = orderItems.productId; so it give common matched value from these 3 table.
};
