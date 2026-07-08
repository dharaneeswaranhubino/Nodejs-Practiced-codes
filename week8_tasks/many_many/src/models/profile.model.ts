import { DataTypes, Model, type Optional } from "sequelize";
import { sequelize } from "../config/database.js";

interface ProfileAttributes {
  id: number;
  bio: string;
  avatar: string;
  address: string;
  userId: number;
}

interface profileCreationAttribute extends Optional<ProfileAttributes, "id"> {}

export class Profile
  extends Model<ProfileAttributes, profileCreationAttribute>
  implements ProfileAttributes
{
  public id!:number;
  public bio!:string;
  public avatar!:string;
  public address!:string;
  public userId!:number;
}

Profile.init(
    {
        id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true,
        },
        bio:{
            type:DataTypes.STRING,
        },
        avatar:{
            type:DataTypes.STRING,
        },
        address:{
            type:DataTypes.STRING,
        },
        userId:{
            type:DataTypes.INTEGER,
            allowNull:false
        }
    },
    {
        sequelize,
        tableName:"user_profiles",
        timestamps:true
    }
)
