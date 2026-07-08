import { User } from "./userModel.js";
import { Product } from "./productModel.js";
import { UserProduct } from "./userProductModel.js";

export const setupAssociations = () => {

    User.belongsToMany(Product, {
      through: UserProduct,
      foreignKey: "userId"
    });
    
    Product.belongsToMany(User, {
      through: UserProduct,
      foreignKey: "productId"
    });
}