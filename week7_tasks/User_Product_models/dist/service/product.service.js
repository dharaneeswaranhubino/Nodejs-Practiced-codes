import { Products } from "../models/product.model.js";
export class ProductService {
    async createProduct(data) {
        const product = await Products.create(data);
        return product;
    }
    async getAllProducts() {
        const allProducts = await Products.findAll();
        return allProducts;
    }
    async getProductById(prodId) {
        const product = await Products.findByPk(prodId);
        return product;
    }
    async getProductByCategory(category) {
        const products = await Products.findAll({ where: { category } });
        return products;
    }
    async updateProduct(prodId, data) {
        const product = await Products.findByPk(prodId);
        if (!product) {
            return null;
        }
        await product.update(data);
        return product;
    }
    async deleteProduct(prodId) {
        const product = await Products.findByPk(prodId);
        if (!product) {
            return null;
        }
        await product.destroy();
        return product;
    }
}
export default new ProductService();
//# sourceMappingURL=product.service.js.map