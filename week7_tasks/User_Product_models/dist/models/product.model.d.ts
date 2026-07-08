import { Model, type Optional } from "sequelize";
export interface ProductAttribute {
    prodId: number;
    productName: string;
    description: string;
    price: number;
    stock: number;
    category: string;
    imageUrl?: string;
    isActive: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}
export interface ProductCreationAttribute extends Optional<ProductAttribute, "prodId" | "imageUrl" | "isActive"> {
}
export declare class Products extends Model<ProductAttribute, ProductCreationAttribute> implements ProductAttribute {
    prodId: number;
    productName: string;
    description: string;
    price: number;
    stock: number;
    category: string;
    imageUrl: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
//# sourceMappingURL=product.model.d.ts.map