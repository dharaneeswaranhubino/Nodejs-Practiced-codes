import { Product } from "../models/productModel.js";
import { User } from "../models/userModel.js";

export class ProductService {

  // Create Product
  async createProduct(data: {
    name: string;
    price: number;
    quantity: number;
  }) {
    return await Product.create(data);
  }

  // Get All Products
  async getAllProducts() {
    return await Product.findAll();
  }

  // Get Product with Users
  async getProductWithUsers(productId: number) {
    const product = await Product.findByPk(productId, {
      include: [
        {
          model: User,
          attributes: ["id", "name"],
          through: {
            attributes: ["quantity"],
          },
        },
      ],
    });

    if (!product) throw new Error("Product not found");

    return product;
  }
}