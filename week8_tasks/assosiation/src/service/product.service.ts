import { Products } from "../models/product.model.js";
import { User } from "../models/User.model.js";

type CreateProductData = {
    productName: string;
    description: string;
    price: number;
    stock: number;
    category: string;
    userId: number;
    imageUrl?: string;
    isActive?: boolean;
}

type UpdateProductData = Partial<CreateProductData>;

export class ProductService {

    async createProduct(data: CreateProductData): Promise<Products> {
        const product = await Products.create(data);
        return product;
    }

    async getAllProducts(): Promise<Products[]> {
        const allProducts = await Products.findAll({
            order: [["createdAt", "desc"]],
            include: [
                {
                    model: User,
                    as: "user"
                }
            ]
        });
        return allProducts;
    }

    async getProductById(prodId: number): Promise<Products | null> {
        const product = await Products.findByPk(prodId);
        return product;
    }

    async getProductByCategory(category: string): Promise<Products[]> {
        const products = await Products.findAll({ where: { category } });
        return products;
    }

    async updateProduct(prodId: number, data: UpdateProductData): Promise<Products | null> {
        const product = await Products.findByPk(prodId);
        if (!product) {
            return null;
        }
        await product.update({
            ...data, updatedAt: new Date(),
        });
        return product;
    }

    async deleteProduct(prodId: number): Promise<Products | null> {
        const product = await Products.findByPk(prodId);
        if (!product) {
            return null;
        }
        await product.destroy();
        return product;
    }

}

export default new ProductService();