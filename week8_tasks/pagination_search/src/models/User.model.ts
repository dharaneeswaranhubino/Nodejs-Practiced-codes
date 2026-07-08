import { DataTypes, Model, type Optional } from "sequelize";
import { sequelize } from "../config/database.js";

export interface UserAttributes {
    id: number;
    name: string;
    email: string;
    phone: string;
    createdAt?: Date;
    updatedAt?: Date | null;
}

interface UserCreationAttributes extends Optional<
    UserAttributes, "id"
> { }

export class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
    public id!: number;
    public name!: string;
    public email!: string;
    public phone!: string;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date | null;
}

User.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        email: {
            type: DataTypes.STRING,
            unique: true,
            allowNull: false,
            validate:{
                isEmail:true
            }
        },
        phone: {
            type: DataTypes.STRING(15),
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
        tableName: "user_details",
        timestamps: true,
        hooks:{
            beforeCreate:async(user)=>{
                user.name = user.name.toUpperCase();
            }
        },
        indexes:[
            {
                name:"userEmail",
                fields:["email"]
            }
        ]
    }
)