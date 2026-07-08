import { Products } from "../models/product.model.js";
type CreateProductData = {
    productName: string;
    description: string;
    price: number;
    stock: number;
    category: string;
    imageUrl?: string;
    isActive?: boolean;
};
type UpdateProductData = Partial<CreateProductData>;
export declare class ProductService {
    createProduct(data: CreateProductData): Promise<Products>;
    getAllProducts(): Promise<Products[]>;
    getProductById(prodId: number): Promise<Products | null>;
    getProductByCategory(category: string): Promise<Products[]>;
    updateProduct(prodId: number, data: UpdateProductData): Promise<Products | null>;
    deleteProduct(prodId: number): Promise<Products | null>;
}
declare const _default: ProductService;
export default _default;
//# sourceMappingURL=product.service.d.ts.map