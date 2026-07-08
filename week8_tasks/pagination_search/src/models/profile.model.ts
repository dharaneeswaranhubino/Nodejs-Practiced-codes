import { DataTypes, Model, type Optional } from "sequelize";
import { sequelize } from "../config/database.js";
import { profile } from "node:console";

interface ProfileAttributes {
    id: number;
    bio: string;
    avatar: string;
    address: string;
    userId: number;
    createdAt?: Date;
    updatedAt?: Date | null;
}

interface profileCreationAttribute extends Optional<ProfileAttributes, "id"> { }

export class Profile
    extends Model<ProfileAttributes, profileCreationAttribute>
    implements ProfileAttributes {
    public id!: number;
    public bio!: string;
    public avatar!: string;
    public address!: string;
    public userId!: number;
    public createdAt!: Date;
    public updatedAt!: Date | null;
}

Profile.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        bio: {
            type: DataTypes.STRING,
        },
        avatar: {
            type: DataTypes.STRING,
        },
        address: {
            type: DataTypes.STRING,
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
        tableName: "user_profiles",
        timestamps: true,
        
    }
)
