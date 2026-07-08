import { DataTypes, Model, type Optional } from "sequelize";
import { sequelize } from "../config/database.js";

export interface ProductAttribute {
    prodId: number;
    productName: string;
    description: string;
    price: number;
    stock: number;
    category: string;
    imageUrl?: string;
    isActive: boolean;
    userId: number;
    createdAt?: Date;
    updatedAt?: Date | null;
}

export interface ProductCreationAttribute extends Optional<
    ProductAttribute, "prodId" | "imageUrl" | "isActive"
> { }

export class Products extends Model<ProductAttribute, ProductCreationAttribute> implements ProductAttribute {
    public prodId!: number;
    public productName!: string;
    public description!: string;
    public price!: number;
    public stock!: number;
    public category!: string;
    public imageUrl!: string;
    public isActive!: boolean;
    public userId!: number;
    public createdAt!: Date;
    public updatedAt!: Date | null;
}

Products.init(
    {
        prodId: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false,
        },
        productName: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
        price: {
            type: DataTypes.DECIMAL(10, 2), // e.g. 99999999.99
            allowNull: false
        },
        stock: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0
        },
        category: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        imageUrl: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        isActive: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true,
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        createdAt: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW,
        },
        updatedAt: {
            type: DataTypes.DATE,
            allowNull: true,
            defaultValue: null,
        },

    },
    {
        sequelize,
        tableName: "product_details",
        timestamps: true
    }
);
